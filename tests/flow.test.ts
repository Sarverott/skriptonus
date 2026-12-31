/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { type Known, plan, readDevlog } from "../tools/devlog-to-github.ts";
import { behind } from "../tools/version.ts";

test("every manifest carries the version of package.json", () => {
  assert.deepEqual(behind(), [], "npm run version");
});

const TODO =
  "# TODO\n\n## Phase 1: start\n\n- [x] a\n\n## Phase 2: go on\n\n- [x] b\n- [ ] c\n\n## Notes\n\n- [ ] d\n";
const ASKED = "# BRAINSTORM\n\n## Q7. Which one?\n\n*Lean:* this one.\n";

/** GitHub after the steps were taken; it stores line ends as \r\n when edited in a browser. */
function onGitHub(wanted: ReturnType<typeof readDevlog>): Known[] {
  return wanted.map(({ title, body, open }, i) => ({
    number: i + 1,
    title,
    body: body.replaceAll("\n", "\r\n"),
    state: open ? "OPEN" : "CLOSED",
  }));
}
const said = (steps: ReturnType<typeof plan>) => steps.map((s) => `${s.do} ${s.wanted.key}`);

test("phases and questions become issues, and settle", () => {
  const wanted = readDevlog(TODO, ASKED);
  assert.deepEqual(
    wanted.map(({ key, open, milestone }) => [key, open, milestone]),
    [
      ["phase-1", false, "Phase 1: start"],
      ["phase-2", true, "Phase 2: go on"],
      ["q-7", true, null],
    ],
  );
  assert.deepEqual(said(plan(wanted, [])), ["create phase-2", "create q-7"]);
  assert.deepEqual(plan(wanted, onGitHub(wanted)), [], "nothing left to do");
});

test("what changed in the devlog changes on GitHub", () => {
  const known = onGitHub(readDevlog(TODO, ASKED));
  const later = readDevlog(TODO.replace("[ ] c", "[x] c"), "# BRAINSTORM\n");
  assert.deepEqual(said(plan(later, known)), ["edit phase-2", "close phase-2", "close q-7"]);
  const again = readDevlog(TODO.replace("[x] a", "[ ] a"), ASKED);
  assert.deepEqual(said(plan(again, known)), ["edit phase-1", "reopen phase-1"]);
});

test("the devlog of this repository can be read", () => {
  const read = (name: string) => fs.readFileSync(`docs/devlog/${name}.md`, "utf8");
  const wanted = readDevlog(read("TODO"), read("BRAINSTORM"));
  const headings = `${read("TODO")}\n${read("BRAINSTORM")}`.match(/^## (Phase|Q)/gm) ?? [];
  assert.equal(wanted.length, headings.length);
  assert.equal(new Set(wanted.map(({ key }) => key)).size, wanted.length, "no number twice");
});
