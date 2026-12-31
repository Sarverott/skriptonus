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
  type FundamentalInformation,
  type LiaisonStigma,
  PHILLARS,
} from "../src/creatorium/_index.ts";
import {
  AbsolutFormula,
  ArchitectonicStructure,
  CultSect,
  DemonicEntity,
  GatewayKirk,
  GuardingIdol,
  InquisitionGuild,
  PantheonAssociacion,
  ProphetHost,
  RegularPerson,
  Skriptonus,
  TempleUnion,
} from "../src/index.ts";
import { parentOf } from "../src/kernel/genealogy.ts";
import { draftSpell, SIGILS } from "../src/universe-initialisation-mechanics.ts";

test("29 pillars, each with its own sigil, can all be summoned", () => {
  assert.equal(Object.keys(PHILLARS).length, 29);
  assert.equal(SIGILS.size, 29);
  for (const [draft, Phillar] of Object.entries(PHILLARS)) {
    assert.equal(Phillar.name, draftSpell(draft));
    const being = new Phillar();
    assert.ok(being instanceof Skriptonus);
    assert.notEqual(being.name, "");
    being.destructor();
  }
});

test("the kernel's genealogy says the same as the classes", () => {
  for (const [draft, Phillar] of Object.entries(PHILLARS)) {
    const ancestor = Object.getPrototypeOf(Phillar).name;
    const expected = ancestor === "Skriptonus" ? "" : ancestor;
    assert.equal(draftSpell(parentOf(draft)), expected, draft);
  }
});

test("a liaison takes in only those its principle allows, once", () => {
  const person = new ProphetHost();
  const demon = new GuardingIdol();
  const kirk = new GatewayKirk();
  const cases: {
    liaison: LiaisonStigma;
    welcome: FundamentalInformation[];
    refused: FundamentalInformation[];
  }[] = [
    { liaison: new CultSect(), welcome: [person], refused: [demon, kirk] },
    { liaison: new PantheonAssociacion(), welcome: [demon], refused: [person, kirk] },
    { liaison: new TempleUnion(), welcome: [kirk], refused: [person, demon] },
    { liaison: new InquisitionGuild(), welcome: [person, demon], refused: [kirk] },
  ];
  for (const { liaison, welcome, refused } of cases) {
    for (const being of welcome) {
      assert.equal(liaison.invite(being), true);
      assert.equal(liaison.invite(being), true);
    }
    for (const being of refused) {
      assert.equal(liaison.invite(being), false);
    }
    assert.deepEqual(liaison.members, welcome);
    assert.equal(liaison.relegate(person), welcome.includes(person));
    assert.equal(liaison.relegate(person), false);
  }
});

test("the absolut formula sees everybody, until they are destructed", () => {
  const universe = new AbsolutFormula();
  const demon = new GuardingIdol({ "summon-name": "ammit" });
  assert.ok(universe.ALL.gods.includes(demon));
  assert.equal(universe.ALL.gods, DemonicEntity.ALL);
  assert.equal(universe.ALL.buildings, ArchitectonicStructure.ALL);
  assert.ok(!(RegularPerson.ALL as unknown[]).includes(demon));
  demon.destructor();
  assert.ok(!universe.ALL.gods.includes(demon));
});

test("baptism never repeats a living name; excommunication frees it", () => {
  // beings of the tests above are still alive under random names, "rei" may be among them
  Skriptonus.nameChronicle.clear();
  // a die that throws 0.2, 0 (one syllable, the first), then higher
  const throws = [0.1, 0, 0.1, 0, 0.1, 0.05];
  const first = Skriptonus.executeBaptism(() => throws.shift() ?? 0.5);
  const second = Skriptonus.executeBaptism(() => throws.shift() ?? 0.5);
  assert.equal(first, "rei");
  assert.equal(second, "zero");
  Skriptonus.throwExcommunication(first);
  assert.equal(Skriptonus.nameChronicle.has(first), false);
  Skriptonus.throwExcommunication(second);
});
