/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Commit,
  dissect,
  enumerate,
  gitGraph,
  hang,
  isMade,
  languages,
  milestones,
  percent,
  title,
} from "../tools/pr-portrait.ts";

const commit = (sha: string, subject: string, ...parents: string[]): Commit => ({
  sha,
  subject,
  parents,
  tags: [],
});

test("the versions a pull request is measured from", () => {
  const tags = [
    "v0.1.0",
    "v1.0.0",
    "v1.10.0",
    "v1.9.3",
    "v1.10.2",
    "v1.10.1",
    "archive/x",
    "v2.0.0-rc1",
  ];
  assert.deepEqual(milestones(tags), [
    { mark: "X", tag: "v1.0.0" },
    { mark: "Y", tag: "v1.10.0" },
    { mark: "Z", tag: "v1.10.2" },
  ]);
  assert.deepEqual(milestones([]), []);
});

test("languages by the lines touched", () => {
  assert.deepEqual(
    languages([
      { path: "a.ts", added: 3, removed: 1 },
      { path: "bench/Dockerfile", added: 9, removed: 0 },
      { path: "b.ts", added: 6, removed: 0 },
      { path: "logo.png", added: 0, removed: 0 },
    ]),
    [
      ["TypeScript", 10],
      ["Docker", 9],
    ],
  );
  assert.equal(percent(1, 3), 33.3);
  assert.equal(percent(1, 0), 0);
  assert.ok(
    isMade("lib/ruby/Gemfile.lock") && isMade("docs/raports/data/1.json") && !isMade("a/lock.ts"),
  );
});

test("titles that say what is inside", () => {
  const work = [commit("b", "feat(sdk): a package", "a"), commit("a", "fix: a bug", "0")];
  assert.equal(
    title("dev/Cleo", "dev-Cleo/docs/mac-seen", work),
    "docs: mac seen (a bug; a package)",
  );
  const merge = commit(
    "m",
    "Merge pull request #51 from Sarverott/dev-Cleo/docs/mac-version",
    "a",
    "b",
  );
  assert.equal(
    title("development", "dev/Cleo", [merge, ...work]),
    "Cleo for development: mac version",
  );
  assert.equal(
    title("revision", "development", work),
    "Loop: development → revision: a bug; a package",
  );
  assert.equal(enumerate(["one", "two", "three"], 9), "one; two and 1 more");
  assert.equal(enumerate([], 9), "");
  assert.deepEqual(dissect("Release: all of it"), {
    kind: "other",
    scope: "",
    text: "Release: all of it",
  });
});

test("the graph draws a merged topic as a branch, and nothing twice", () => {
  const graph = gitGraph(
    "development",
    "dev/Cleo",
    [
      commit(
        "m000000",
        "Merge pull request #7 from Sarverott/dev-Cleo/feat/x",
        "a000000",
        "t000000",
      ),
      commit("t000000", 'feat: a "quoted" `thing`', "a000000"),
      commit("a000000", "docs: first", "0000000"),
    ],
    "0000000",
  );
  assert.match(graph, /branch "dev-Cleo\/feat\/x"\n {2}commit id: "t000000 a quoted thing"/);
  assert.match(graph, /merge "dev-Cleo\/feat\/x" id: "m000000" tag: "#7"/);
  const ids = [...graph.matchAll(/id: "([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length);
});

test("the portrait respects what people wrote", () => {
  const pull = {
    title: "Loop",
    body: "By BOS.",
    author: { is_bot: true },
    baseRefName: "b",
    headRefName: "h",
  };
  const once = hang(pull, "Loop: $& a → b", "one $&");
  assert.equal(once.title, "Loop: $& a → b");
  assert.ok(once.first && once.body.startsWith("By BOS.\n\n"));
  const again = hang({ ...pull, ...once, body: `${once.body}\nP.S.` }, "Loop: a → b, more", "two");
  assert.equal(again.title, "Loop: a → b, more");
  assert.ok(
    !again.first &&
      again.body.includes("two") &&
      !again.body.includes("one $&") &&
      again.body.endsWith("P.S."),
  );
  const renamed = hang({ ...pull, title: "Sett's own", body: again.body }, "Loop: other", "three");
  assert.equal(renamed.title, "Sett's own");
  assert.equal(hang({ ...pull, ...renamed }, "Loop: other", "four").title, "Sett's own");
  assert.equal(hang({ ...pull, author: { is_bot: false } }, "Loop: other", "five").title, "Loop");
});
