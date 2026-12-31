# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

import unittest
from pathlib import Path

import skriptonus

SHEET = Path(__file__).parents[3] / "build" / "answers.tsv"
HAS_NATIVE = any((Path(skriptonus.__file__).parent / "_kernel").glob("lib*"))
ENGINES = ["wasm", "native"] if HAS_NATIVE else ["wasm"]


class KernelTest(unittest.TestCase):
    def test_answers_as_typescript(self):
        for engine in ENGINES:
            kernel = skriptonus.Kernel(engine)
            ask = {
                "parentOf": kernel.parent_of,
                "descendsFrom": lambda a, b: str(kernel.descends_from(a, b)).lower(),
                "draftSigil": kernel.draft_sigil,
                "timestampEncode": lambda n: kernel.timestamp_encode(int(n)),
                "ipacOctet": lambda n: kernel.ipac_octet(int(n)),
            }
            lines = SHEET.read_text().split("\n")[:-1]
            self.assertGreater(len(lines), 1000)
            for line in lines:
                name, *args, expected = line.split("\t")
                self.assertEqual(ask[name](*args), expected, f"{engine}: {line}")

    def test_refuses_what_has_no_answer(self):
        for engine in ENGINES:
            kernel = skriptonus.Kernel(engine)
            for refused in (
                lambda: kernel.draft_sigil("ż-ó"),
                lambda: kernel.ipac_octet(256),
                lambda: kernel.timestamp_encode(-1),
            ):
                self.assertRaises(ValueError, refused)
            self.assertEqual(kernel.draft_sigil("demonic-entity"), "de", "and goes on")
        self.assertRaises(ValueError, skriptonus.Kernel, "steam")

    @unittest.skipUnless(HAS_NATIVE, "no compiled program in this package")
    def test_the_program(self):
        self.assertEqual(
            skriptonus.describe("demonic-entity", "fundamental-information"),
            [
                ("de", "demonic-entity", "being-existance"),
                ("fi", "fundamental-information", ""),
            ],
        )
        self.assertRaises(ValueError, skriptonus.describe, "two words")


if __name__ == "__main__":
    unittest.main()
