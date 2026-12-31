#!/usr/bin/env node
/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import fs from "node:fs";
import repl from "node:repl";
import { parseArgs } from "node:util";
import { PHILLARS } from "./creatorium/_index.ts";
import { Realm } from "./edged-space-scafolding.ts";
import { parentOf } from "./kernel/genealogy.ts";
import { draftSigil } from "./kernel/naming.ts";
import { drawBranch } from "./realm-tree-branching.ts";
import { Skriptonus } from "./skriptonus.ts";
import { colors, cosmicDebugger, refusals } from "./small-cosmic-debugger.ts";
import { DEFAULT_SEED, draftSpell, plantBearing } from "./universe-initialisation-mechanics.ts";

const USAGE = `skriptonus [path]            open the maker's enchantment book (REPL) on a realm
skriptonus --tree [path]     draw the tree of a realm
skriptonus --vitality [path] say which demonic entities of a realm are alive
skriptonus --ask <question> [path]
                             a spiritual preacher answers, through its demonic entity
skriptonus --list-phillars   sigil, spell and ancestor of every pillar

  --preacher <name>  who answers, when the realm has several
  --seed <file>      another seed-of-realm.json
  --debug            say everything that happens, on stderr; refusals are always said`;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    tree: { type: "boolean" },
    vitality: { type: "boolean" },
    ask: { type: "string" },
    preacher: { type: "string" },
    "list-phillars": { type: "boolean" },
    seed: { type: "string" },
    debug: { type: "boolean" },
    help: { type: "boolean", short: "h" },
  },
});

function theBigBang(): Realm {
  return Realm.theBigBang(
    positionals[0] ?? ".",
    values.seed ? plantBearing(values.seed) : DEFAULT_SEED,
    values.debug ? cosmicDebugger("Skriptonus") : refusals(),
  );
}

function openEnchantmentBook(realm: Realm): void {
  const book = repl.start({
    prompt: `${colors("front", "red")}#~makers_enchantment_book~> ${colors()}`,
  });
  const pillars = Object.values(PHILLARS).map((Phillar) => [Phillar.name, Phillar]);
  Object.assign(book.context, Object.fromEntries(pillars), {
    SKRIPTONUS: Skriptonus,
    REALM: realm,
    UNIVERSE: realm.universe,
    SCRIBES: Skriptonus.nameChronicle,
  });
  Object.defineProperty(book.context, "help", {
    get: () =>
      `REALM, UNIVERSE, SCRIBES, SKRIPTONUS, ${Object.keys(PHILLARS).map(draftSpell).join(", ")}`,
  });
  Object.defineProperty(book.context, "bye", {
    get: () => {
      book.close();
      return "BYE";
    },
  });
  fs.mkdirSync("logs", { recursive: true });
  book.setupHistory("logs/repl-history.txt", () => {});
}

if (values.help) {
  console.log(USAGE);
} else if (values["list-phillars"]) {
  for (const draft of Object.keys(PHILLARS)) {
    console.log(
      `${draftSigil(draft)}  ${draftSpell(draft)}  ${draftSpell(parentOf(draft))}`.trimEnd(),
    );
  }
} else if (values.vitality) {
  for (const { demon, vitality } of await theBigBang().vitality()) {
    console.log(`${vitality.state}  ${demon.name}  ${demon.constructor.name}  ${vitality.detail}`);
  }
} else if (values.ask !== undefined) {
  try {
    for await (const piece of theBigBang().ask(values.ask, values.preacher)) {
      process.stdout.write(piece);
    }
    process.stdout.write("\n");
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
} else if (values.tree) {
  console.log(drawBranch(theBigBang().ygdrasilion.rootSheme));
} else {
  openEnchantmentBook(theBigBang());
}
