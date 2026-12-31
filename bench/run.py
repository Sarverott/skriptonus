# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
"""python bench/run.py native|wasm once|load   (the protocol is in run.ts)"""

import json
import sys
from time import perf_counter_ns

import skriptonus

BATCH = 200


def round_of(ask, seconds):
    start = now = perf_counter_ns()
    end = start + int(seconds * 1e9)
    calls = 0
    while now < end:
        for _ in range(BATCH):
            ask()
        calls += BATCH
        now = perf_counter_ns()
    return (now - start) / calls


engine, mode = sys.argv[1:]
kernel = skriptonus.Kernel(engine)
if mode == "once":
    print(kernel.parent_of("gateway-kirk"))
else:
    questions = {
        "parentOf": lambda: kernel.parent_of("gateway-kirk"),
        "descendsFrom": lambda: kernel.descends_from("authoritar-deity", "fundamental-information"),
        "draftSigil": lambda: kernel.draft_sigil("spiritual-preacher"),
        "timestampEncode": lambda: kernel.timestamp_encode(1798700000000),
        "ipacOctet": lambda: kernel.ipac_octet(171),
    }
    found = {}
    for name, ask in questions.items():
        round_of(ask, 0.5)
        found[name] = [round_of(ask, 0.15) for _ in range(7)]
    print(json.dumps(found))
