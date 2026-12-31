/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// The devlog as GitHub sees it: a milestone and an issue per phase of TODO.md, an issue per
// open question of BRAINSTORM.md. The markdown stays the source; this only follows it.
//   node tools/devlog-to-github.ts [--dry]   (needs gh, logged in)
// The idea and the markers come from Sett's P-jol-roll, scripts/devops/github/devlog.py.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const BLOB = "https://github.com/Sarverott/skriptonus/blob/development/docs";
const LABELS = {
  devlog: ["5319e7", "follows docs/devlog, written by tools/devlog-to-github.ts"],
  phase: ["0e8a16", "a phase of TODO.md"],
  question: ["d876e3", "a question for Sett, Q<n> of BRAINSTORM.md"],
} as const;

export interface Wanted {
  key: string;
  title: string;
  body: string;
  label: "phase" | "question";
  milestone: string | null;
  open: boolean;
}

export interface Known {
  number: number;
  title: string;
  body: string;
  state: "OPEN" | "CLOSED";
}

export interface Step {
  do: "create" | "edit" | "close" | "reopen";
  number: number | null;
  wanted: Wanted;
}

const marker = (key: string) => `<!-- devlog:${key} -->`;

function sections(markdown: string): { title: string; text: string }[] {
  return markdown
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [title = "", ...rest] = part.split("\n");
      return { title: title.trim(), text: rest.join("\n").trim() };
    });
}

export function readDevlog(todo: string, brainstorm: string): Wanted[] {
  const phases = sections(todo).flatMap(({ title, text }): Wanted[] => {
    const number = /^Phase (\d+):/.exec(title)?.[1];
    if (number === undefined) {
      return [];
    }
    return [
      {
        key: `phase-${number}`,
        title,
        body: `${text}\n\nFrom [TODO.md](${BLOB}/devlog/TODO.md): tick it there, not here.`,
        label: "phase",
        milestone: title,
        open: /^- \[ \]/m.test(text),
      },
    ];
  });
  const questions = sections(brainstorm).flatMap(({ title, text }): Wanted[] => {
    const number = /^Q(\d+)\./.exec(title)?.[1];
    if (number === undefined) {
      return [];
    }
    return [
      {
        key: `q-${number}`,
        title,
        body: `${text}\n\nSett answers in [ORDERS.md](${BLOB}/devlog/ORDERS.md); a word is enough when the lean is right.`,
        label: "question",
        milestone: null,
        open: true,
      },
    ];
  });
  return [...phases, ...questions].map((wanted) => ({
    ...wanted,
    body: `${marker(wanted.key)}\n${wanted.body}`,
  }));
}

/** What has to change on GitHub. A question that left BRAINSTORM.md was answered. */
export function plan(wanted: Wanted[], known: Known[]): Step[] {
  const steps: Step[] = [];
  for (const want of wanted) {
    const found = known.find((issue) => issue.body.startsWith(marker(want.key)));
    if (!found) {
      if (want.open) {
        steps.push({ do: "create", number: null, wanted: want });
      }
      continue;
    }
    const { number } = found;
    if (found.title !== want.title || found.body.replaceAll("\r\n", "\n").trim() !== want.body) {
      steps.push({ do: "edit", number, wanted: want });
    }
    if (want.open !== (found.state === "OPEN")) {
      steps.push({ do: want.open ? "reopen" : "close", number, wanted: want });
    }
  }
  for (const issue of known) {
    const key = /^<!-- devlog:(q-\d+) -->/.exec(issue.body)?.[1];
    if (key && issue.state === "OPEN" && !wanted.some((want) => want.key === key)) {
      const { title, body } = issue;
      steps.push({
        do: "close",
        number: issue.number,
        wanted: { key, title, body, label: "question", milestone: null, open: false },
      });
    }
  }
  return steps;
}

function gh(...args: string[]): string {
  return execFileSync("gh", args, { encoding: "utf8" });
}

function milestones(wanted: Wanted[]): void {
  type Milestone = { number: number; title: string; state: "open" | "closed" };
  const path = "repos/{owner}/{repo}/milestones";
  const known = JSON.parse(gh("api", `${path}?state=all&per_page=100`)) as Milestone[];
  for (const { milestone, open } of wanted) {
    if (milestone === null) {
      continue;
    }
    const state = open ? "open" : "closed";
    const number = /^Phase \d+:/.exec(milestone)?.[0] ?? milestone;
    const found = known.find(({ title }) => title.startsWith(number));
    if (!found) {
      gh("api", path, "-f", `title=${milestone}`, "-f", `state=${state}`);
    } else if (found.title !== milestone || found.state !== state) {
      const one = `${path}/${found.number}`;
      gh("api", "-X", "PATCH", one, "-f", `title=${milestone}`, "-f", `state=${state}`);
    }
  }
}

function take({ do: action, number, wanted }: Step): void {
  const id = String(number);
  const { title, body, label, milestone } = wanted;
  // gh finds only open milestones by name; a finished phase keeps the one it has
  const under = milestone === null || !wanted.open ? [] : ["--milestone", milestone];
  switch (action) {
    case "create":
      gh(
        ...["issue", "create", "--title", title, "--body", body],
        ...["--label", "devlog", "--label", label, ...under],
      );
      break;
    case "edit":
      gh("issue", "edit", id, "--title", title, "--body", body, ...under);
      break;
    case "reopen":
      gh("issue", "reopen", id);
      break;
    case "close": {
      const where =
        label === "question" ? `Answered; Sett's words are in ${BLOB}/changelog` : "Done";
      gh("issue", "close", id, "--comment", `${where}.`);
      break;
    }
  }
}

if (import.meta.main) {
  const dry = process.argv.includes("--dry");
  const wanted = readDevlog(
    fs.readFileSync("docs/devlog/TODO.md", "utf8"),
    fs.readFileSync("docs/devlog/BRAINSTORM.md", "utf8"),
  );
  // Only issues with the label: anybody can write a marker, only the project can label.
  const fields = "number,title,body,state";
  const known = JSON.parse(
    gh(
      ...["issue", "list", "--label", "devlog", "--state", "all"],
      "--limit",
      "500",
      "--json",
      fields,
    ),
  ) as Known[];
  const steps = plan(wanted, known);
  if (!dry) {
    for (const [name, [color, description]] of Object.entries(LABELS)) {
      gh("label", "create", name, "--color", color, "--description", description, "--force");
    }
    milestones(wanted);
  }
  for (const step of steps) {
    console.log(`${step.do} ${step.number ? `#${step.number} ` : ""}${step.wanted.title}`);
    if (!dry) {
      take(step);
    }
  }
  console.log(`${steps.length} change(s)${dry ? ", none made" : ""}`);
}
