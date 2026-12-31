/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
/**
 * The portrait of a pull request: a title and a body drawn from git alone.
 * What is in it, how much changed and in which languages, how far it is from the last versions,
 * its piece of the history as a graph, and the same once more as JSON.
 *
 * Usage: gh pr view 1 --json title,body,author,baseRefName,headRefName | node tools/pr-portrait.ts
 *   prints { "title", "body", "first" }; scripts/flow/pr-portrait.sh gives it to GitHub.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { extname } from "node:path";

export interface Commit {
  sha: string;
  parents: string[];
  subject: string;
  tags: string[];
}

export interface Change {
  path: string;
  added: number;
  removed: number;
}

const KINDS: Record<string, string> = {
  feat: "New",
  fix: "Repaired",
  perf: "Quicker",
  refactor: "Rebuilt inside",
  docs: "Written",
  test: "Tested",
  ci: "Workflows",
  build: "Packages",
  chore: "Housekeeping",
};

const LANGUAGES: Record<string, string> = {
  ".ts": "TypeScript",
  ".js": "JavaScript",
  ".py": "Python",
  ".rb": "Ruby",
  ".gemspec": "Ruby",
  ".java": "Java",
  ".cs": "C#",
  ".csproj": "C#",
  ".c": "C",
  ".blood": "Blood",
  ".sh": "Shell",
  ".md": "Markdown",
  ".ipynb": "Jupyter",
  ".yml": "YAML",
  ".yaml": "YAML",
  ".json": "JSON",
  ".toml": "TOML",
  ".xml": "XML",
};

/** Written by machines: counted as files, left out of the lines and the percents. */
const MADE = /(^|\/)(package-lock\.json|uv\.lock|Gemfile\.lock)$|^docs\/raports\/data\//;

const SHOWN = { commits: 14, side: 6, bullets: 25 };

export const isMade = (path: string): boolean => MADE.test(path);

export function language(path: string): string {
  if (/(^|\/)Dockerfile(\.|$)/.test(path)) {
    return "Docker";
  }
  return LANGUAGES[extname(path)] ?? "other";
}

const sum = (numbers: number[]): number => numbers.reduce((a, b) => a + b, 0);
export const percent = (part: number, whole: number): number =>
  whole === 0 ? 0 : Math.round((1000 * part) / whole) / 10;

/** Lines touched per language, the largest first. */
export function languages(changes: Change[]): [string, number][] {
  const touched = new Map<string, number>();
  for (const { path, added, removed } of changes) {
    const name = language(path);
    touched.set(name, (touched.get(name) ?? 0) + added + removed);
  }
  return [...touched].filter(([, lines]) => lines > 0).sort((a, b) => b[1] - a[1]);
}

/** `feat(sdk): text` taken apart; what does not follow the convention is "other". */
export function dissect(subject: string): { kind: string; scope: string; text: string } {
  const [, kind = "", scope = "", text = ""] =
    /^(\w+)(?:\(([^)]*)\))?!?: (.+)$/.exec(subject) ?? [];
  return kind in KINDS ? { kind, scope, text } : { kind: "other", scope: "", text: subject };
}

/** The versions to measure from: where this major began, where this minor began, the last one. */
export function milestones(tags: string[]): { mark: "X" | "Y" | "Z"; tag: string }[] {
  const versions = tags
    .map((tag) => ({ tag, parts: /^v(\d+)\.(\d+)\.(\d+)$/.exec(tag)?.slice(1).map(Number) ?? [] }))
    .filter(({ parts }) => parts.length === 3)
    .sort((a, b) => {
      const at = a.parts.findIndex((part, i) => part !== b.parts[i]);
      return at < 0 ? 0 : (a.parts[at] ?? 0) - (b.parts[at] ?? 0);
    });
  const last = versions.at(-1);
  if (!last) {
    return [];
  }
  const begins = (depth: number) =>
    versions.find(({ parts }) => parts.slice(0, depth).every((part, i) => part === last.parts[i]));
  return [
    { mark: "X", tag: (begins(1) ?? last).tag },
    { mark: "Y", tag: (begins(2) ?? last).tag },
    { mark: "Z", tag: last.tag },
  ];
}

/** `dev-Cleo/docs/mac-version` as "mac version". */
const words = (branch: string): string =>
  branch.replace(/^dev-[^/]+\/[^/]+\//, "").replaceAll("-", " ");

/** The topics merged on the way, the first one first, from the subjects GitHub gives to merges. */
export function topics(commits: Commit[]): string[] {
  const found = commits.flatMap(({ subject }) => {
    const branch = /^Merge pull request #\d+ from [^/]+\/(dev-[^/]+\/.+)$/.exec(subject)?.[1];
    return branch ? [words(branch)] : [];
  });
  return [...new Set(found.reverse())];
}

/** As many parts as fit, then how many were left out. */
export function enumerate(parts: string[], room: number): string {
  let said = parts[0] ?? "";
  if (said.length > room) {
    said = `${said.slice(0, room - 1).trimEnd()}…`;
  }
  let count = Math.min(1, parts.length);
  while (count < parts.length && `${said}; ${parts[count]}`.length <= room) {
    said += `; ${parts[count++]}`;
  }
  return count < parts.length ? `${said} and ${parts.length - count} more` : said;
}

export function title(base: string, head: string, commits: Commit[]): string {
  const work = commits
    .filter(({ parents }) => parents.length < 2)
    .map(({ subject }) => dissect(subject));
  const texts = work.map(({ text }) => text).reverse();
  const topic = /^dev-[^/]+\/([^/]+)\/(.+)$/.exec(head);
  if (topic) {
    return `${topic[1]}: ${words(head)} (${enumerate(texts, 110)})`;
  }
  const merged = topics(commits);
  const what = enumerate(merged.length > 0 ? merged : texts, 110);
  if (head === "dev/dependabot") {
    return `build(deps): the week's updates (${what})`;
  }
  if (head.startsWith("dev/")) {
    return `${head.slice(4)} for ${base}: ${what}`;
  }
  return `Loop: ${head} → ${base}: ${what}`;
}

/** Text of a commit in Markdown, without waking anybody up or opening a tag. */
const quiet = (text: string): string =>
  text.replace(/[<>]/g, (sign) => (sign === "<" ? "&lt;" : "&gt;")).replace(/@(?=\w)/g, "@\u200b");
/** Text inside the quotes of Mermaid. */
const plain = (text: string, room = 26): string => {
  const safe = text.replace(/[^\p{L}\p{N} .,:()/_-]/gu, "").trim();
  return safe.length > room ? `${safe.slice(0, room - 1).trimEnd()}…` : safe;
};

/** The commits this pull request brings, with the branches that were merged into it. */
export function gitGraph(base: string, head: string, commits: Commit[], from: string): string {
  const known = new Map(commits.map((commit) => [commit.sha, commit]));
  const line = (start: string | undefined): Commit[] => {
    const seen: Commit[] = [];
    for (let at = known.get(start ?? ""); at; at = known.get(at.parents[0] ?? "")) {
      seen.push(at);
    }
    return seen.reverse();
  };
  const dot = ({ sha, subject, tags }: Commit) =>
    `commit id: "${sha.slice(0, 7)} ${plain(dissect(subject).text)}"${tags[0] ? ` tag: "${plain(tags[0])}"` : ""}`;
  const main = line(commits[0]?.sha);
  const out = [
    `%%{init: {"gitGraph": {"mainBranchName": "${plain(base, 60)}", "showCommitLabel": true}}}%%`,
    "gitGraph LR:",
    `  commit id: "${from.slice(0, 7)} ${plain(base)}"`,
    `  branch "${plain(head, 60)}"`,
  ];
  if (main.length > SHOWN.commits) {
    out.push(`  commit id: "${main.length - SHOWN.commits} steps before" type: HIGHLIGHT`);
  }
  const drawn = new Set(main.map(({ sha }) => sha));
  const names = new Set([base, head]);
  for (const commit of main.slice(-SHOWN.commits)) {
    const side = line(commit.parents[1]).filter(({ sha }) => !drawn.has(sha));
    if (side.length === 0) {
      out.push(`  ${dot(commit)}`);
      continue;
    }
    for (const { sha } of side) {
      drawn.add(sha);
    }
    const [, number = "", branch = ""] =
      /^Merge pull request #(\d+) from [^/]+\/(.+)$/.exec(commit.subject) ?? [];
    let name = plain(branch || `merged ${commit.sha.slice(0, 7)}`, 60);
    if (names.has(name)) {
      name = `${name} ${commit.sha.slice(0, 7)}`;
    }
    names.add(name);
    out.push(`  branch "${name}"`);
    if (side.length > SHOWN.side) {
      out.push(
        `  commit id: "${side.length - SHOWN.side} before ${commit.sha.slice(0, 7)}" type: HIGHLIGHT`,
      );
    }
    out.push(...side.slice(-SHOWN.side).map((each) => `  ${dot(each)}`));
    out.push(`  checkout "${plain(head, 60)}"`);
    const tag = commit.tags[0] ?? (number ? `#${number}` : "");
    out.push(`  merge "${name}" id: "${commit.sha.slice(0, 7)}"${tag ? ` tag: "${tag}"` : ""}`);
  }
  out.push(
    `  checkout "${plain(base, 60)}"`,
    `  merge "${plain(head, 60)}" id: "this pull request" type: HIGHLIGHT`,
  );
  return out.join("\n");
}

const fence = (kind: string, text: string): string => `\`\`\`${kind}\n${text}\n\`\`\``;
const table = (head: string[], rows: (string | number)[][]): string =>
  [head, head.map((_, i) => (i === 0 ? "---" : "--:")), ...rows]
    .map((row) => `| ${row.join(" | ")} |`)
    .join("\n");

export interface Facts {
  base: string;
  head: string;
  from: string;
  to: string;
  commits: Commit[];
  changes: Change[];
  files: { added: number; changed: number; renamed: number; deleted: number };
  since: {
    mark: string;
    tag: string;
    files: number;
    added: number;
    removed: number;
    different: number;
  }[];
}

export function body(facts: Facts): string {
  const { base, head, commits, changes, files, since } = facts;
  const work = commits.filter(({ parents }) => parents.length < 2);
  const written = changes.filter(({ path }) => !isMade(path));
  const added = sum(written.map((change) => change.added));
  const removed = sum(written.map((change) => change.removed));
  const spoken = languages(written);
  const all = added + removed;
  const shares = Object.fromEntries(spoken.map(([name, lines]) => [name, percent(lines, all)]));

  const groups = [...Object.entries(KINDS), ["other", "Other"] as const].flatMap(([kind, name]) => {
    const mine = work.filter(({ subject }) => dissect(subject).kind === kind);
    if (mine.length === 0) {
      return [];
    }
    const bullets = mine.slice(0, SHOWN.bullets).map(({ sha, subject }) => {
      const { scope, text } = dissect(subject);
      return `- ${scope ? `**${quiet(scope)}:** ` : ""}${quiet(text)} (${sha.slice(0, 7)})`;
    });
    if (mine.length > SHOWN.bullets) {
      bullets.push(`- and ${mine.length - SHOWN.bullets} more`);
    }
    return [`**${name}**\n\n${bullets.join("\n")}`];
  });

  const places = new Map<string, number>();
  for (const { path, added: more, removed: less } of written) {
    const place = path.includes("/") ? `${path.split("/")[0]}` : "root";
    places.set(place, (places.get(place) ?? 0) + more + less);
  }
  const ranked = [...places].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const parts = [
    `## What is in it\n\n${groups.join("\n\n") || "Only merges."}`,
    `## In numbers\n\n${table(
      ["", "added", "changed", "renamed", "deleted"],
      [["files", files.added, files.changed, files.renamed, files.deleted]],
    )}\n\n**${work.length}** ${work.length === 1 ? "commit" : "commits"}, **+${added}** and **−${removed}** lines. Lock files and measured data are counted as files, not as lines.`,
  ];
  if (all > 0) {
    const pie = spoken.slice(0, 9).map(([name, lines]) => `  "${name}" : ${lines}`);
    parts.push(
      `### Languages\n\n${table(
        ["language", "lines touched", "share"],
        spoken.map(([name, lines]) => [name, lines, `${percent(lines, all)} %`]),
      )}\n\n${fence("mermaid", `pie showData title Lines touched, by language\n${pie.join("\n")}`)}`,
      `### Places\n\n${fence(
        "mermaid",
        [
          "xychart-beta horizontal",
          '  title "Lines touched, by folder"',
          `  x-axis [${ranked.map(([name]) => `"${plain(name)}"`).join(", ")}]`,
          `  bar [${ranked.map(([, lines]) => lines).join(", ")}]`,
        ].join("\n"),
      )}`,
    );
  }
  if (since.length > 0) {
    const names: Record<string, string> = {
      X: "the present major",
      Y: "the present minor",
      Z: "the last release",
    };
    parts.push(
      `## How far from the last versions\n\n${table(
        ["since", "version", "files", "lines added", "lines removed", "different"],
        since.map((s) => [
          `**${s.mark}**, ${names[s.mark]}`,
          s.tag,
          s.files,
          s.added,
          s.removed,
          `**${s.different} %**`,
        ]),
      )}\n\nDifferent: lines added and removed, out of all the lines of both sides.`,
    );
  }
  parts.push(
    `## Its piece of the history\n\n${fence("mermaid", gitGraph(base, head, commits, facts.from))}`,
  );
  const data = {
    base,
    head,
    from: facts.from,
    to: facts.to,
    commits: work.length,
    files,
    lines: { added, removed },
    languages: shares,
    since: Object.fromEntries(since.map(({ mark, tag, different }) => [mark, { tag, different }])),
  };
  parts.push(
    `<details><summary>The same as JSON</summary>\n\n${fence("json", JSON.stringify(data, null, 2))}\n\n</details>`,
  );
  return parts.join("\n\n");
}

const OPEN = /<!-- portrait (\S*) -->[\s\S]*<!-- \/portrait -->/;
const CALL =
  "> **Jarvis** (@copilot), please sum this pull request up in a comment: what it changes and for whom, and where a reviewer should look first.";

export interface Pull {
  title: string;
  body: string;
  author: { is_bot: boolean };
  baseRefName: string;
  headRefName: string;
}

/**
 * Hangs the portrait into a pull request. What people wrote around it stays, and so does a title
 * a person gave; `first` tells that there was no portrait before.
 */
export function hang(
  pull: Pull,
  titled: string,
  drawn: string,
): { title: string; body: string; first: boolean } {
  const before = OPEN.exec(pull.body);
  const ours = before ? decodeURIComponent(before[1] ?? "") === pull.title : pull.author.is_bot;
  const shown = ours ? titled : pull.title;
  // an empty mark says that the title belongs to a person
  const mark = ours ? encodeURIComponent(titled) : "";
  const framed = `<!-- portrait ${mark} -->\n${CALL}\n\n${drawn}\n<!-- /portrait -->`;
  const text = before
    ? pull.body.replace(OPEN, () => framed)
    : `${pull.body.trimEnd()}\n\n${framed}`.trimStart();
  return { title: shown, body: text, first: !before };
}

// --- git

const git = (...args: string[]): string =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 }).trimEnd();
const rows = (text: string): string[] => (text === "" ? [] : text.split("\n"));
const EMPTY = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";

function changesOf(...range: string[]): Change[] {
  // -z: a renamed file comes as "added removed", then the old and the new name
  const fields = git("diff", "--numstat", "-z", "-M", ...range).split("\0");
  const changes: Change[] = [];
  while (fields.length > 0) {
    const [added = "", removed = "", name = ""] = (fields.shift() ?? "").split("\t");
    if (added === "") {
      continue;
    }
    const [, renamed = ""] = name ? [] : fields.splice(0, 2);
    const path = name || renamed;
    changes.push({ path, added: Number(added) || 0, removed: Number(removed) || 0 });
  }
  return changes;
}

const linesAt = (rev: string): number =>
  sum(
    changesOf(EMPTY, rev)
      .filter(({ path }) => !isMade(path))
      .map(({ added }) => added),
  );

export function look(baseRev: string, headRev: string, base: string, head: string): Facts {
  const from = git("merge-base", baseRev, headRev);
  const to = git("rev-parse", headRev);
  const commits = rows(
    git(
      "log",
      "--topo-order",
      "--decorate-refs=refs/tags/v*",
      "--format=%H%x09%P%x09%D%x09%s",
      `${baseRev}..${headRev}`,
    ),
  ).map((row): Commit => {
    const [sha = "", parents = "", tags = "", ...subject] = row.split("\t");
    return {
      sha,
      parents: parents.split(" ").filter(Boolean),
      tags: [...tags.matchAll(/tag: ([^,]+)/g)].map(([, tag = ""]) => tag),
      subject: subject.join("\t"),
    };
  });
  const states = rows(git("diff", "--name-status", "-M", from, to)).map((row) => row[0]);
  const count = (...letters: string[]) =>
    states.filter((state) => letters.includes(state ?? "")).length;
  const total = linesAt(to);
  const since = milestones(rows(git("tag", "--merged", to, "--list", "v*"))).map(
    ({ mark, tag }) => {
      const all = changesOf(tag, to);
      const written = all.filter(({ path }) => !isMade(path));
      const added = sum(written.map((change) => change.added));
      const removed = sum(written.map((change) => change.removed));
      return {
        mark,
        tag,
        files: all.length,
        added,
        removed,
        different: percent(added + removed, linesAt(tag) + total),
      };
    },
  );
  return {
    base,
    head,
    from,
    to,
    commits,
    changes: changesOf(from, to),
    files: {
      added: count("A", "C"),
      changed: count("M", "T"),
      renamed: count("R"),
      deleted: count("D"),
    },
    since,
  };
}

if (import.meta.main) {
  const pull = JSON.parse(fs.readFileSync(0, "utf8")) as Pull;
  const { baseRefName: base, headRefName: head } = pull;
  const facts = look(`origin/${base}`, `origin/${head}`, base, head);
  console.log(JSON.stringify(hang(pull, title(base, head, facts.commits), body(facts))));
}
