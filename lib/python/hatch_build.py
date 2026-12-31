# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""A wheel with native files in it is only for this platform; without them it is for all."""

import platform
import sys
import sysconfig
from pathlib import Path

from hatchling.builders.hooks.plugin.interface import BuildHookInterface


class NativeWheel(BuildHookInterface):
    def initialize(self, version, build_data):
        kernel = Path(self.root, "skriptonus", "_kernel")
        if not (kernel / "kernel.wasm").exists():
            raise FileNotFoundError("no kernel.wasm: task wasm:build, then task sdk:python")
        if any(kernel.glob("libskriptonus-kernel.*")):
            # what Blood's programs ask for: glibc 2.36 (packed relocations), macOS 15
            if sys.platform == "linux":
                place = f"manylinux_2_36_{platform.machine()}"
            elif sys.platform == "darwin":
                place = f"macosx_15_0_{platform.machine()}"
            else:
                place = sysconfig.get_platform().replace("-", "_").replace(".", "_")
            build_data["tag"] = f"py3-none-{place}"
            build_data["pure_python"] = False
