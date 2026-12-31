# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""Runs every engine, one after another, and writes what it cost: time, memory, processor, size.

    python bench/measure.py <out.json>     inside the image of bench/Dockerfile (task bench)

Each engine is a process of its own: its start is repeated, its load is watched every 50 ms.
"""

import json
import os
import platform
import statistics
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

JAVA = ["java", "-cp", "/opt/java-run/*:/opt/java-run", "Run"]
ENGINES = {
    "blood-program": ["build/skriptonus-kernel-static", "gateway-kirk"],
    "blood-library-c": ["/opt/run-c"],
    "typescript-node": ["node", "bench/run.ts", "typescript"],
    "wasm-node": ["node", "bench/run.ts", "wasm"],
    "wasm-java": JAVA,
    "wasm-dotnet": ["dotnet", "/opt/dotnet-run/Run.dll"],
    "wasm-ruby": ["ruby", "-I/opt/ruby/lib", "bench/run.rb"],
    "wasm-python": ["/opt/python/bin/python", "bench/run.py", "wasm"],
    "native-python": ["/opt/python/bin/python", "bench/run.py", "native"],
}
STARTS = 15
TICKS = os.sysconf("SC_CLK_TCK")
PAGE = os.sysconf("SC_PAGE_SIZE")


def child_of(pid):
    children = Path(f"/proc/{pid}/task/{pid}/children")
    while True:
        try:
            if found := children.read_text().split():
                return int(found[0])
        except (FileNotFoundError, ProcessLookupError):
            return None


def watch(command, sample=False):
    """One process: its output, seconds, processor seconds, peak memory, and samples of both."""
    reader, writer = os.pipe()
    process = subprocess.Popen(
        ["/bin/sh", "-c", f'exec /opt/launch "$@" 3>&{writer}', "launch", *command],
        stdout=subprocess.PIPE,
        text=True,
        pass_fds=[writer],
    )
    os.close(writer)
    start = time.perf_counter()
    samples = []
    if sample and (pid := child_of(process.pid)):
        while True:
            try:
                stat = Path(f"/proc/{pid}/stat").read_text().rpartition(")")[2].split()
            except (FileNotFoundError, ProcessLookupError):
                break
            if stat[0] == "Z":
                break
            cpu = (int(stat[11]) + int(stat[12])) / TICKS
            samples.append(
                [round(time.perf_counter() - start, 3), round(cpu, 2), int(stat[21]) * PAGE // 1024]
            )
            time.sleep(0.05)
    out = process.communicate()[0]
    if process.returncode != 0:
        raise SystemExit(f"{command} ended with {process.returncode}")
    with os.fdopen(reader) as told:
        wall, cpu, peak = told.read().split()
    return {
        "out": out.strip(),
        "wall_s": float(wall),
        "cpu_s": float(cpu),
        "peak_kib": int(peak),
        "samples": samples,
    }


def engine(name, command):
    once = command if name == "blood-program" else [*command, "once"]
    expected = "architectonic-structure"
    watch(once)  # the first one reads the disk
    starts = [watch(once) for _ in range(STARTS)]
    for start in starts:
        if start["out"].split(" ")[-1] != expected:
            raise SystemExit(f"{name} said {start['out']}")
    found = {
        "start": {
            "wall_s": [s["wall_s"] for s in starts],
            "cpu_s": [s["cpu_s"] for s in starts],
            "peak_kib": [s["peak_kib"] for s in starts],
        }
    }
    if name != "blood-program":
        load = watch([*command, "load"], sample=True)
        found["ns_per_call"] = json.loads(load.pop("out"))
        found["load"] = load
    print(name, f"{statistics.median(found['start']['wall_s']) * 1000:.1f} ms", file=sys.stderr)
    return found


def size(path):
    path = Path(path)
    files = [path] if path.is_file() else [f for f in path.rglob("*") if f.is_file() and not f.is_symlink()]
    return sum(f.stat().st_size for f in files)


def said(*command):
    run = subprocess.run(command, capture_output=True, text=True, check=True)
    return (run.stdout or run.stderr).strip().split("\n")[0]


def allowed():
    """The limit of the container (docker run --cpus), in processors."""
    quota, period = Path("/sys/fs/cgroup/cpu.max").read_text().split()
    return os.cpu_count() if quota == "max" else int(quota) / int(period)


def main(out):
    cpu = next(
        (line.split(":")[1].strip() for line in Path("/proc/cpuinfo").read_text().split("\n") if line.startswith("model name")),
        platform.machine(),
    )
    files = sorted(Path("build/packages").iterdir())
    result = {
        "when": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "version": json.loads(Path("package.json").read_text())["version"],
        "machine": {
            "cpu": cpu,
            "arch": platform.machine(),
            "cores": os.cpu_count(),
            "cores_allowed": allowed(),
            "memory_kib": int(Path("/proc/meminfo").read_text().split()[1]),
            "kernel": platform.release(),
            "load_before": os.getloadavg()[0],
        },
        "runtimes": {
            "node": said("node", "--version"),
            "java": said("java", "-version"),
            "dotnet": said("dotnet", "--list-runtimes"),
            "ruby": said("ruby", "--version"),
            "python": said("/opt/python/bin/python", "--version"),
        },
        "engines": {name: engine(name, command) for name, command in ENGINES.items()},
        "bytes": {
            "packages": {f.name: size(f) for f in files},
            "with_dependencies": {
                "java": size("/opt/java-run"),
                "dotnet": size("/opt/dotnet-run"),
                "ruby": size("/opt/ruby/lib") + size("/opt/gems"),
                "python": size("/opt/python-installed"),
            },
        },
    }
    result["machine"]["load_after"] = os.getloadavg()[0]
    Path(out).write_text(json.dumps(result, indent=1) + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
