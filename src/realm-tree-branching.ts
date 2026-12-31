/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import fs from "node:fs";
import path from "node:path";
import type { FundamentalInformation } from "./creatorium/_index.ts";
import type { Enchantments } from "./skriptonus.ts";
import { type Debug, silence } from "./small-cosmic-debugger.ts";
import { JSONs } from "./standard-equations-extension.ts";
import { DEFAULT_SEED, isRecord, type Seed, SIGILS } from "./universe-initialisation-mechanics.ts";

export interface Summoned {
  sigil: string;
  spell: string;
  enchantments: Enchantments;
  instance: FundamentalInformation;
}

/** One file with a "sigil" inside: `<family>.<localId>.json`. */
export interface Node extends Summoned {
  family: string;
  localId: string | null;
}

/** `<spouted>.spout.json`: a sign that something here lives elsewhere. */
export interface Spout {
  spouted: string;
  relocator: unknown;
  destination: unknown;
}

export interface Branch {
  upon: string;
  summon: Summoned | null;
  with: Node[];
  annexing: Spout[];
  inherit: Branch[];
}

export type Spelling =
  | { kind: "sigil-booked"; sigil: string; json: Enchantments }
  | { kind: "sigil-paged"; sigil: string; json: Enchantments }
  | { kind: "spouted-volume"; json: Record<string, unknown> }
  | { kind: "unknown-sigil"; sigil: string }
  | { kind: "nonspellable-file" };

/** What a file means to the realm. */
export function readSpellingType(dirPath: string, name: string, seed = DEFAULT_SEED): Spelling {
  const { declaration, extension } = seed["summon-spell"];
  const parts = name.split(".");
  const last = parts.at(-1);
  if (last !== extension && last !== "json") {
    return { kind: "nonspellable-file" };
  }
  const json = JSONs.load(path.join(dirPath, name));
  if (!isRecord(json)) {
    return { kind: "nonspellable-file" };
  }
  const booked = parts.length === 3 && parts[0] === declaration && last === extension;
  const sigil = booked ? parts[1] : json.sigil;
  if (typeof sigil === "string") {
    if (!SIGILS.has(sigil)) {
      return { kind: "unknown-sigil", sigil };
    }
    return { kind: booked ? "sigil-booked" : "sigil-paged", sigil, json: json as Enchantments };
  }
  if (parts.length === 3 && parts[1] === "spout" && "relocator" in json && "destination" in json) {
    return { kind: "spouted-volume", json };
  }
  return { kind: "nonspellable-file" };
}

function summon(sigil: string, enchantments: Enchantments, dirPath: string): Summoned {
  const phillar = SIGILS.get(sigil);
  if (!phillar) {
    throw new Error(`no pillar answers to the sigil "${sigil}"`);
  }
  return { sigil, spell: phillar.name, enchantments, instance: new phillar(enchantments, dirPath) };
}

/** Grows the tree of a directory; symbolic links are not followed. */
export function exploreRealmBranch(
  dirPath: string,
  seed: Seed = DEFAULT_SEED,
  debug: Debug = silence,
): Branch {
  debug("log", `exploring branch at "${dirPath}"...`);
  const branch: Branch = { upon: dirPath, summon: null, with: [], annexing: [], inherit: [] };
  const content = fs
    .readdirSync(dirPath, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  for (const item of content) {
    if (item.isDirectory()) {
      if (seed.excluded["from-realm-branches"].includes(item.name)) {
        debug("ring", `directory "${item.name}" excluded from realm, skipping...`);
      } else {
        branch.inherit.push(exploreRealmBranch(path.join(dirPath, item.name), seed, debug));
      }
      continue;
    }
    if (!item.isFile()) {
      continue;
    }
    const spelling = readSpellingType(dirPath, item.name, seed);
    const [first = "", second = ""] = item.name.split(".");
    switch (spelling.kind) {
      case "sigil-booked":
        if (branch.summon) {
          debug("ring", `second sigil of one branch ignored: ${path.join(dirPath, item.name)}`);
        } else {
          branch.summon = summon(spelling.sigil, spelling.json, dirPath);
        }
        break;
      case "sigil-paged":
        branch.with.push({
          family: first,
          localId: item.name.split(".").length > 2 ? second : null,
          ...summon(spelling.sigil, spelling.json, dirPath),
        });
        break;
      case "spouted-volume":
        branch.annexing.push({
          spouted: first,
          relocator: spelling.json.relocator,
          destination: spelling.json.destination,
        });
        break;
      case "unknown-sigil":
        debug("ring", `sigil "${spelling.sigil}" of ${item.name} summons nobody`);
        break;
    }
  }
  return branch;
}

/** Every branch, the deepest first. */
export function* branches(root: Branch): Generator<Branch> {
  for (const child of root.inherit) {
    yield* branches(child);
  }
  yield root;
}

export function drawBranch(branch: Branch, depth = 0): string {
  const pad = "  ".repeat(depth);
  const who = branch.summon ? ` ~ ${branch.summon.spell} "${branch.summon.instance.name}"` : "";
  return [
    `${pad}${path.basename(branch.upon)}/${who}`,
    ...branch.with.map((node) => `${pad}  * ${node.spell} "${node.instance.name}"`),
    ...branch.annexing.map((spout) => `${pad}  > ${spout.spouted}`),
    ...branch.inherit.map((child) => drawBranch(child, depth + 1)),
  ].join("\n");
}
