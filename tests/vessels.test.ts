/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { DemonicEntity, GuardingIdol, Realm } from "../src/index.ts";

const home = fs.mkdtempSync(path.join(os.tmpdir(), "vessels-"));
const environment = { ...process.env };

// Stands for Docker's API and for any server that answers.
const docker = http.createServer((request, response) => {
  const name = /\/containers\/([^/]+)\/json/.exec(request.url ?? "")?.[1];
  const states: Record<string, object> = {
    ollama: { Running: true, Status: "running" },
    sleeper: { Running: false, Status: "exited" },
  };
  const State = states[name ?? ""];
  assert.equal(request.method, "GET", "it only looks");
  response.writeHead(State ? 200 : 404, { "content-type": "application/json" });
  response.end(JSON.stringify(State ? { State } : { message: "no such container" }));
});
let port = 0;

before(async () => {
  await new Promise<void>((ready) => {
    docker.listen(0, "127.0.0.1", ready);
  });
  port = (docker.address() as AddressInfo).port;
  // Stand-ins that check their arguments and answer as the real programs do
  const programs = {
    systemctl: `case "$*" in
  "--user show --property=LoadState,ActiveState,SubState -- bus.service") printf 'LoadState=loaded\\nActiveState=active\\nSubState=running\\n';;
  "show --property=LoadState,ActiveState,SubState -- cron.service") printf 'LoadState=loaded\\nActiveState=failed\\nSubState=failed\\n';;
  *) printf 'LoadState=not-found\\nActiveState=inactive\\nSubState=dead\\n';;
esac`,
    virsh: `case "$*" in
  *"domstate -- anubis") printf 'running\\n\\n';;
  *"domstate -- osiris") printf 'shut off\\n\\n';;
  *) echo "error: failed to get domain 'x'" >&2; exit 1;;
esac`,
  };
  for (const [name, text] of Object.entries(programs)) {
    fs.writeFileSync(path.join(home, name), `#!/bin/sh\n${text}\n`, { mode: 0o755 });
  }
  process.env.PATH = `${home}:${environment.PATH}`;
  process.env.DOCKER_HOST = `tcp://127.0.0.1:${port}`;
});
after(() => {
  docker.close();
  process.env.PATH = environment.PATH;
  delete process.env.DOCKER_HOST;
  fs.rmSync(home, { recursive: true });
});

const look = (vessel?: unknown) => new DemonicEntity({ "summon-name": "x", vessel }).vitality();

test("each kind of vessel is seen running, stopped and absent", async () => {
  const cases: [vessel: object, state: string, detail: string][] = [
    [{ container: "ollama" }, "running", "running"],
    [{ container: "sleeper" }, "stopped", "exited"],
    [{ container: "nobody" }, "absent", "no such container"],
    [{ daemon: "bus.service", user: true }, "running", "active (running)"],
    [{ daemon: "cron.service" }, "stopped", "failed (failed)"],
    [{ daemon: "nobody.service" }, "absent", "no such unit"],
    [{ server: `http://127.0.0.1:${port}/` }, "running", "HTTP 404"],
    [{ vm: "anubis" }, "running", "running"],
    [{ vm: "osiris" }, "stopped", "shut off"],
    [{ vm: "nobody" }, "absent", "no such domain"],
  ];
  for (const [vessel, state, detail] of cases) {
    assert.deepEqual(await look(vessel), { state, detail }, JSON.stringify(vessel));
  }
});

test("a closed door is a stopped server", async () => {
  const closed = http.createServer();
  await new Promise<void>((ready) => {
    closed.listen(0, "127.0.0.1", ready);
  });
  const { port: free } = closed.address() as AddressInfo;
  await new Promise((done) => closed.close(done));
  assert.equal((await look({ server: `http://127.0.0.1:${free}` })).state, "stopped");
});

test("what cannot be asked is unknown, and says why", async () => {
  const cases: [vessel: unknown, why: RegExp][] = [
    [undefined, /no "vessel"/],
    [{}, /exactly one of/],
    [{ vm: "a", server: "b" }, /exactly one of/],
    [{ container: 7 }, /not a name/],
    [{ server: "file:///etc/hostname" }, /cannot ask over file:/],
    [{ server: "not an address" }, /ERR_INVALID_URL/],
  ];
  for (const [vessel, why] of cases) {
    const { state, detail } = await look(vessel);
    assert.equal(state, "unknown");
    assert.match(detail, why);
  }
  process.env.DOCKER_HOST = "tcp://127.0.0.1:1";
  assert.deepEqual(await look({ container: "ollama" }), {
    state: "unknown",
    detail: "ECONNREFUSED",
  });
  process.env.DOCKER_HOST = `tcp://127.0.0.1:${port}`;
});

test("a realm asks its own demons, descendants too, and only when told to", async () => {
  const world = path.join(home, "world");
  fs.mkdirSync(path.join(world, "temple"), { recursive: true });
  const write = (name: string, content: object) =>
    fs.writeFileSync(path.join(world, name), JSON.stringify(content));
  write("sigil.mc.json", { "summon-name": "forge" });
  write("voice.1.json", { sigil: "de", "summon-name": "voice", vessel: { container: "ollama" } });
  write("temple/sigil.gi.json", { "summon-name": "ammit", vessel: { vm: "osiris" } });
  const realm = Realm.theBigBang(world);
  assert.deepEqual(
    realm.demons().map((demon) => demon.name),
    ["ammit", "voice"],
  );
  assert.ok(realm.demons()[0] instanceof GuardingIdol);
  // execFileSync would block the Docker stand-in, so the container is out of reach here
  const said = execFileSync(process.execPath, ["src/main.ts", "--vitality", world], {
    encoding: "utf8",
    env: { ...process.env, DOCKER_HOST: "tcp://127.0.0.1:1" },
  });
  assert.equal(
    said,
    "stopped  ammit  GuardingIdol  shut off\nunknown  voice  DemonicEntity  ECONNREFUSED\n",
  );
});
