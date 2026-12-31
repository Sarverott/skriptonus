# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""A wheel with native files in it is only for this platform; without them it is for all."""

import sysconfig
from pathlib import Path

from hatchling.builders.hooks.plugin.interface import BuildHookInterface


class NativeWheel(BuildHookInterface):
    def initialize(self, version, build_data):
        kernel = Path(self.root, "skriptonus", "_kernel")
        if not (kernel / "kernel.wasm").exists():
            raise FileNotFoundError("no kernel.wasm: task wasm:build, then task sdk:python")
        if any(kernel.glob("libskriptonus-kernel.*")):
            platform = sysconfig.get_platform().replace("-", "_").replace(".", "_")
            # Blood links against the glibc of the building machine, 2.34 or newer
            build_data["tag"] = f"py3-none-{platform.replace('linux_', 'manylinux_2_34_')}"
            build_data["pure_python"] = False
