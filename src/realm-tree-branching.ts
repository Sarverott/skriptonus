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
  | { kind: "broken-spell"; reason: string }
  | { kind: "nonspellable-file" };

function reasonOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** What a file means to the realm. JSON that is broken matters only where a sigil was meant. */
export function readSpellingType(dirPath: string, name: string, seed = DEFAULT_SEED): Spelling {
  const { declaration, extension } = seed["summon-spell"];
  const parts = name.split(".");
  const last = parts.at(-1);
  if (last !== extension && last !== "json") {
    return { kind: "nonspellable-file" };
  }
  const booked = parts.length === 3 && parts[0] === declaration && last === extension;
  const spouted = parts.length === 3 && parts[1] === "spout";
  let text = "";
  let json: unknown;
  try {
    text = fs.readFileSync(path.join(dirPath, name), "utf8");
    json = JSON.parse(text);
  } catch (error) {
    // a file that could not even be read has no text to judge by
    const meant = booked || spouted || text === "" || text.includes('"sigil"');
    return meant
      ? { kind: "broken-spell", reason: reasonOf(error) }
      : { kind: "nonspellable-file" };
  }
  if (!isRecord(json)) {
    return booked
      ? { kind: "broken-spell", reason: "not a JSON object" }
      : { kind: "nonspellable-file" };
  }
  const sigil = booked ? parts[1] : json.sigil;
  if (typeof sigil === "string") {
    if (!SIGILS.has(sigil)) {
      return { kind: "unknown-sigil", sigil };
    }
    return { kind: booked ? "sigil-booked" : "sigil-paged", sigil, json: json as Enchantments };
  }
  if (spouted && "relocator" in json && "destination" in json) {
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

function contentOf(dirPath: string): fs.Dirent[] {
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : 1));
}

/**
 * Grows the tree of a directory; symbolic links are not followed. A closed directory inside
 * stays in the tree as an empty place; only the root has to be readable.
 */
export function exploreRealmBranch(
  dirPath: string,
  seed: Seed = DEFAULT_SEED,
  debug: Debug = silence,
): Branch {
  return growBranch(dirPath, contentOf(dirPath), seed, debug);
}

function growBranch(dirPath: string, content: fs.Dirent[], seed: Seed, debug: Debug): Branch {
  debug("log", `exploring branch at "${dirPath}"...`);
  const branch: Branch = { upon: dirPath, summon: null, with: [], annexing: [], inherit: [] };
  for (const item of content) {
    if (item.isDirectory()) {
      if (seed.excluded["from-realm-branches"].includes(item.name)) {
        debug("log", `directory "${item.name}" excluded from realm, skipping...`);
      } else {
        const childPath = path.join(dirPath, item.name);
        let inside: fs.Dirent[] = [];
        try {
          inside = contentOf(childPath);
        } catch (error) {
          debug("ring", `a closed place: ${reasonOf(error)}`);
        }
        branch.inherit.push(growBranch(childPath, inside, seed, debug));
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
        debug(
          "ring",
          `sigil "${spelling.sigil}" of ${path.join(dirPath, item.name)} summons nobody`,
        );
        break;
      case "broken-spell":
        debug("ring", `${path.join(dirPath, item.name)} summons nobody: ${spelling.reason}`);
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
