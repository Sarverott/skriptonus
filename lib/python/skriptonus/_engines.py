# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""Two ways to reach the same five functions. A text goes in as bytes with a length; an answer
is written into a room as far as it fits, and its full length comes back."""

from __future__ import annotations

import ctypes
from pathlib import Path

import wasmtime

_TEXT = [ctypes.c_char_p, ctypes.c_size_t]
_WHOLE = {"timestamp_encode": ctypes.c_uint64, "ipac_octet": ctypes.c_uint32}


class NativeEngine:
    def __init__(self, library: Path) -> None:
        self._library = ctypes.PyDLL(str(library))
        self._functions = {}
        for name in ("parent_of", "draft_sigil", "timestamp_encode", "ipac_octet"):
            function = self._library[f"skriptonus_{name}"]
            function.argtypes = [_WHOLE[name]] if name in _WHOLE else list(_TEXT)
            function.argtypes = [*function.argtypes, *_TEXT]
            function.restype = ctypes.c_uint32
            self._functions[name] = function
        self._descends = self._library["skriptonus_descends_from"]
        self._descends.argtypes = [*_TEXT, *_TEXT]
        self._descends.restype = ctypes.c_bool

    def say(self, name: str, value: bytes | int, room: int) -> tuple[int, bytes]:
        out = ctypes.create_string_buffer(room)
        given = (value, len(value)) if isinstance(value, bytes) else (value,)
        return self._functions[name](*given, out, room), out.raw

    def agree(self, name: str, one: bytes, other: bytes) -> bool:
        return self._descends(one, len(one), other, len(other))


class WasmEngine:
    def __init__(self, wasm: Path) -> None:
        engine = wasmtime.Engine()
        self._store = wasmtime.Store(engine)
        instance = wasmtime.Instance(
            self._store, wasmtime.Module.from_file(engine, str(wasm)), []
        )
        self._exports = instance.exports(self._store)
        self._memory = self._exports["memory"]
        self._call("__wasm_call_ctors")

    def _call(self, name: str, *args: int) -> int:
        return self._exports[name](self._store, *args)

    def _lend(self, value: bytes) -> tuple[int, int]:
        at = self._call("blood_alloc", max(1, len(value)), 16)
        self._memory.write(self._store, value, at)
        return at, len(value)

    def _free(self, at: int, size: int) -> None:
        self._call("blood_free", at, max(1, size))

    def say(self, name: str, value: bytes | int, room: int) -> tuple[int, bytes]:
        given = self._lend(value) if isinstance(value, bytes) else (value,)
        out = self._call("blood_alloc", room, 16)
        length = self._call(f"skriptonus_{name}", *given, out, room)
        said = bytes(self._memory.read(self._store, out, out + min(length, room)))
        self._free(out, room)
        if isinstance(value, bytes):
            self._free(*given)
        return length, said

    def agree(self, name: str, one: bytes, other: bytes) -> bool:
        first, second = self._lend(one), self._lend(other)
        said = self._call(f"skriptonus_{name}", *first, *second) == 1
        self._free(*first)
        self._free(*second)
        return said
