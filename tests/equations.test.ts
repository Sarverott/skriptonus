/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { MINISTRs, RANDSTRs, ROCKCRYPTs } from "../src/index.ts";

// Expected values were taken from the JavaScript of 2022-2026, before the port.

test("MINISTRs encode as the old code did", () => {
  const stamps = [0, 1, 35, 36, 1798700000000].map((n) => MINISTRs.timestampEncode(n));
  assert.deepEqual(stamps, ["", "w", "0", "qw", "7jgzis9v"]);
  const addresses = ["127.0.0.1", "192.168.150.1", "255.255.255.255"];
  assert.deepEqual(
    addresses.map((ip) => MINISTRs.ipac(ip)),
    ["E6....0.", ".B79580.", "EEEEEEEE"],
  );
  assert.equal(MINISTRs.maco("00:1a:2b:3c:4d:5e"), ".3fh2ISu");
  assert.equal(MINISTRs.maco("FF:FF:FF:FF:FF:FF"), "________");
});

test("MINISTRs refuse what is not an address or a character", () => {
  for (const wrong of ["", "1.2.3", "1.2.3.256", "1.2.3.-4", "a.b.c.d"]) {
    assert.throws(() => MINISTRs.ipac(wrong), RangeError, wrong);
  }
  assert.throws(() => MINISTRs.maco("00:1a:2b"), RangeError);
  assert.throws(() => MINISTRs.interfaceCharCoding(64), RangeError);
  assert.throws(() => MINISTRs.timestampEncode(1.5), RangeError);
});

test("the timekeeper opens what it closed, also past exact Fibonacci numbers", () => {
  assert.equal(ROCKCRYPTs.purpleLightTimekeeper("void", "key"), "\u0011öþë");
  const long = "The physics of the void. ".repeat(80);
  const closed = ROCKCRYPTs.purpleLightTimekeeper(long, "anubis");
  assert.equal(
    createHash("sha256").update(closed, "utf16le").digest("hex"),
    "6da043f72f09ecf14b550e578433bb80d6aee8fa6fd96feaa4455bfc9286bdc6",
  );
  assert.equal(ROCKCRYPTs.timekeepLightPurpler(closed, "anubis"), long);
});

test("RANDSTRs keep to their length and range", () => {
  assert.match(RANDSTRs.fromMatrix(50, "ab"), /^[ab]{50}$/);
  assert.match(RANDSTRs.betweenChars(200, "a", "d"), /^[abc]{200}$/);
});
