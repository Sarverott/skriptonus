/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { type Draft, PHILLARS } from "./creatorium/_index.ts";
import { draftSigil } from "./kernel/naming.ts";
import seedOfRealm from "./seed-of-realm.json" with { type: "json" };
import { JSONs } from "./standard-equations-extension.ts";

export type Seed = typeof seedOfRealm;
export type Phillar = (typeof PHILLARS)[Draft];

export const DEFAULT_SEED: Seed = seedOfRealm;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Reads another seed; parts it leaves out come from the default one. */
export function plantBearing(seedPath: string): Seed {
  const planted = JSONs.load(seedPath);
  if (!isRecord(planted)) {
    throw new Error(`seed is not able to define universe: ${seedPath}`);
  }
  const seed = { ...DEFAULT_SEED, ...planted } as Seed;
  const branches: unknown = seed.excluded?.["from-realm-branches"];
  const spell: unknown = seed["summon-spell"];
  if (
    !Array.isArray(branches) ||
    !isRecord(spell) ||
    typeof spell.declaration !== "string" ||
    typeof spell.extension !== "string"
  ) {
    throw new Error(`seed has a broken "excluded" or "summon-spell": ${seedPath}`);
  }
  return seed;
}

/** demonic-entity: DemonicEntity */
export function draftSpell(draft: string): string {
  return draft
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

/** Sigil to pillar: `de` summons DemonicEntity. */
export const SIGILS: ReadonlyMap<string, Phillar> = new Map(
  Object.entries(PHILLARS).map(([draft, phillar]) => [draftSigil(draft), phillar]),
);
