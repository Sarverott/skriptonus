/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { stripVTControlCharacters } from "node:util";
import { GuardingIdol, MakersChapel, plantBearing, Realm } from "../src/index.ts";

const home = fs.mkdtempSync(path.join(os.tmpdir(), "realm-"));
after(() => fs.rmSync(home, { recursive: true }));

function write(file: string, content: unknown): string {
  const full = path.join(home, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, typeof content === "string" ? content : JSON.stringify(content));
  return full;
}

write("world/sigil.mc.json", { "summon-name": "forge" });
write("world/anubis/watcher.1.json", { sigil: "gi", "summon-name": "ammit" });
write("world/anubis/road.spout.json", { relocator: "ssh", destination: "elsewhere" });
write("world/anubis/broken.json", "{ not json");
write("world/anubis/list.json", ["sigil"]);
write("world/anubis/stranger.json", { sigil: "zz" });
write("world/node_modules/sigil.de.json", {});
const world = path.join(home, "world");

test("a directory grows into a tree of summoned entities", () => {
  const said: string[] = [];
  const realm = Realm.theBigBang(world, undefined, (status, ...message) => {
    said.push(`${status} ${message.join(" ")}`);
  });
  const { rootSheme, branchShematics } = realm.ygdrasilion;
  assert.ok(rootSheme.summon?.instance instanceof MakersChapel);
  assert.equal(rootSheme.summon.instance.name, "forge");
  assert.equal(rootSheme.summon.instance.location, world);
  assert.equal(rootSheme.inherit.length, 1, "node_modules is excluded");
  const anubis = rootSheme.inherit[0];
  assert.ok(anubis);
  assert.equal(anubis.with.length, 1);
  assert.ok(anubis.with[0]?.instance instanceof GuardingIdol);
  assert.equal(anubis.with[0].family, "watcher");
  assert.equal(anubis.with[0].localId, "1");
  assert.deepEqual(anubis.annexing, [
    { spouted: "road", relocator: "ssh", destination: "elsewhere" },
  ]);
  assert.deepEqual(branchShematics, [anubis, rootSheme], "the deepest first");
  assert.ok(said.some((line) => line.startsWith("ring") && line.includes('"zz"')));
});

test("a seed that is not JSON, or is broken, is refused", () => {
  assert.throws(() => plantBearing(write("bad.json", "{,}")), /not able to define universe/);
  const broken = write("broken.json", { "summon-spell": null });
  assert.throws(() => plantBearing(broken), /broken/);
  const custom = plantBearing(
    write("ok.json", { excluded: { "from-realm-branches": ["anubis"] } }),
  );
  assert.equal(
    Realm.theBigBang(world, custom).ygdrasilion.rootSheme.inherit[0]?.upon,
    path.join(world, "node_modules"),
  );
});

test("the command line draws the tree and lists the pillars", () => {
  const run = (...args: string[]) =>
    execFileSync(process.execPath, ["src/main.ts", ...args], { encoding: "utf8" });
  assert.equal(
    run("--tree", world),
    'world/ ~ MakersChapel "forge"\n  anubis/\n    * GuardingIdol "ammit"\n    > road\n',
  );
  assert.equal(run("--list-phillars").trim().split("\n").length, 29);
});

test("what is refused is said aloud, and the rest of the realm is read", () => {
  const typo = write("refusing/a.1.json", { sigil: "dee" });
  const comma = write("refusing/b.1.json", '{"sigil":"de","summon-name":"voice",}');
  const booked = write("refusing/inner/sigil.de.json", "[]");
  write("refusing/tsconfig.json", "{ // a comment\n}");
  write("refusing/node_modules/x.json", {});
  write("refusing/z.1.json", { sigil: "gi", "summon-name": "ammit" });
  const args = ["src/main.ts", "--tree", path.join(home, "refusing")];
  const { status, stdout, stderr } = spawnSync(process.execPath, args, { encoding: "utf8" });
  assert.equal(status, 0);
  assert.equal(stdout, 'refusing/\n  * GuardingIdol "ammit"\n  inner/\n');
  const said = stderr.trim().split("\n");
  assert.equal(said.length, 3, stderr);
  assert.equal(said[0], `skriptonus: sigil "dee" of ${typo} summons nobody`);
  assert.ok(said[1]?.startsWith(`skriptonus: ${comma} summons nobody: `));
  assert.equal(said[2], `skriptonus: ${booked} summons nobody: not a JSON object`);
});

test("a closed door does not end the reading", {
  skip: process.platform === "win32" || process.getuid?.() === 0,
}, () => {
  const file = write("guarded/closed.1.json", { sigil: "gi" });
  const cell = path.dirname(write("guarded/cell/sigil.de.json", {}));
  write("guarded/open/sigil.mc.json", { "summon-name": "forge" });
  const said: string[] = [];
  fs.chmodSync(file, 0);
  fs.chmodSync(cell, 0);
  try {
    const { rootSheme } = Realm.theBigBang(path.dirname(file), undefined, (status, ...message) => {
      if (status === "ring") {
        said.push(message.join(" "));
      }
    }).ygdrasilion;
    assert.deepEqual(
      rootSheme.inherit.map((branch) => branch.summon?.instance.name),
      [undefined, "forge"],
    );
    assert.equal(said.length, 2);
    assert.ok(said.some((line) => line.includes(cell)));
    assert.ok(said.some((line) => line.includes(file)));
  } finally {
    fs.chmodSync(cell, 0o755);
  }
  assert.throws(() => Realm.theBigBang(path.join(home, "nowhere")), /ENOENT/);
});

test("the enchantment book has the pillars within reach", () => {
  const said = execFileSync(process.execPath, [path.resolve("src/main.ts"), world], {
    cwd: home,
    encoding: "utf8",
    input: 'new HolyCrusader({ "summon-name": "sett" }).name\nUNIVERSE.ALL.gods.length\nbye\n',
  });
  const answers = stripVTControlCharacters(said).split("#~makers_enchantment_book~> ");
  assert.equal(answers[1], "'sett'\n");
  assert.equal(answers[2], "2\n", "the idol of the realm and the new crusader");
});
