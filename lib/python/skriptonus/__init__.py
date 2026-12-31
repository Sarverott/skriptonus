# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""The kernel of Skriptonus: the genealogy of the pillars, their sigils, and two encodings.

>>> import skriptonus
>>> kernel = skriptonus.Kernel()
>>> kernel.parent_of("demonic-entity")
'being-existance'
"""

from __future__ import annotations

import subprocess
from pathlib import Path
from typing import Literal

from ._engines import NativeEngine, WasmEngine

__all__ = ["Kernel", "describe"]

_FILES = Path(__file__).parent / "_kernel"
_FIRST_ROOM = 64


def _native_library() -> Path | None:
    return next(iter(sorted(_FILES.glob("libskriptonus-kernel.*"))), None)


class Kernel:
    """The kernel, held to the answers of the TypeScript it was translated from.

    ``engine`` is "native" (a library compiled for this machine), "wasm" (WebAssembly, on
    any machine Wasmtime runs on) or "auto": native when this wheel has it, else wasm.
    With "wasm", one kernel serves one thread at a time.
    """

    def __init__(self, engine: Literal["auto", "native", "wasm"] = "auto") -> None:
        if engine not in ("auto", "native", "wasm"):
            raise ValueError(f"no such engine: {engine}")
        library = None if engine == "wasm" else _native_library()
        if engine == "native" and library is None:
            raise RuntimeError("this package has no native kernel for your machine; use wasm")
        self._engine = NativeEngine(library) if library else WasmEngine(_FILES / "kernel.wasm")
        self.engine = "native" if library else "wasm"

    def __repr__(self) -> str:
        return f"<skriptonus.Kernel {self.engine}>"

    def parent_of(self, draft: str) -> str:
        """The pillar it comes from; empty for the first one and for strangers."""
        return self._answer("parent_of", _name(draft))

    def descends_from(self, draft: str, ancestor: str) -> bool:
        return self._engine.agree("descends_from", _name(draft), _name(ancestor))

    def draft_sigil(self, draft: str) -> str:
        """The initials of a draft name: "demonic-entity" is "de"."""
        return self._answer("draft_sigil", _name(draft))

    def timestamp_encode(self, moment: int) -> str:
        if not 0 <= moment < 2**63:
            raise ValueError(f"not a moment: {moment}")
        return self._answer("timestamp_encode", moment)

    def ipac_octet(self, octet: int) -> str:
        if not 0 <= octet <= 255:
            raise ValueError(f"not an octet: {octet}")
        return self._answer("ipac_octet", octet)

    def _answer(self, name: str, value: bytes | int) -> str:
        length, said = self._engine.say(name, value, _FIRST_ROOM)
        if length > _FIRST_ROOM:
            length, said = self._engine.say(name, value, length)
        return said[:length].decode("ascii")


def describe(*drafts: str) -> list[tuple[str, str, str]]:
    """Asks the compiled program, in a process of its own: (sigil, draft, ancestor) of each."""
    program = _FILES / "skriptonus-kernel"
    if not program.exists():
        raise RuntimeError("this package has no compiled program for your machine; use Kernel")
    for draft in drafts:
        if not draft or " " in draft or "\n" in draft:
            raise ValueError(f"not a draft name: {draft!r}")
        _name(draft)
    run = subprocess.run([program, *drafts], capture_output=True, text=True, check=True)
    lines = [line.split(" ") for line in run.stdout.splitlines()]
    return [(sigil, draft, *(rest or [""])) for sigil, draft, *rest in lines]


def _name(draft: str) -> bytes:
    if not draft.isascii():
        raise ValueError(f"a draft name is plain ASCII: {draft}")
    return draft.encode("ascii")
