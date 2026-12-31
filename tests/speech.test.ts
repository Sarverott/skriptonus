/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { promisify } from "node:util";
import { DemonicEntity, Realm } from "../src/index.ts";
import { addressOf } from "../src/speech.ts";

const home = fs.mkdtempSync(path.join(os.tmpdir(), "speech-"));
const heard: unknown[] = [];

// Stands for ollama: says back what it heard, in two pieces.
const ollama = http.createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
  }
  const { model, messages } = JSON.parse(body);
  heard.push([request.method, request.url, model, messages]);
  if (model !== "llama3") {
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: `model '${model}' not found` }));
    return;
  }
  for (const content of ["you asked: ", messages[0].content]) {
    response.write(`${JSON.stringify({ message: { role: "assistant", content }, done: false })}\n`);
  }
  response.end(`${JSON.stringify({ message: { role: "assistant", content: "" }, done: true })}\n`);
});

let address = "";
before(async () => {
  await new Promise<void>((ready) => {
    ollama.listen(0, "127.0.0.1", ready);
  });
  address = `http://127.0.0.1:${(ollama.address() as AddressInfo).port}`;
});
after(() => {
  ollama.close();
  fs.rmSync(home, { recursive: true });
});

function realm(name: string, ...beings: object[]): string {
  const place = path.join(home, name);
  fs.mkdirSync(place);
  beings.forEach((being, i) => {
    fs.writeFileSync(path.join(place, `being.${i}.json`), JSON.stringify(being));
  });
  return place;
}
const voice = () => ({ sigil: "de", "summon-name": "voice", vessel: { server: address } });
const preacher = (name: string, more: object = {}) => ({
  sigil: "sp",
  "summon-name": name,
  "speaks-through": "voice",
  model: "llama3",
  ...more,
});
async function ask(place: string, name?: string): Promise<string> {
  let said = "";
  for await (const piece of Realm.theBigBang(place).ask("who are you?", name)) {
    said += piece;
  }
  return said;
}

test("a preacher answers through its demon", async () => {
  const place = realm("one", voice(), preacher("thoth"));
  Realm.theBigBang(place);
  assert.deepEqual(heard, [], "reading a realm says nothing to anybody");
  assert.equal(await ask(place), "you asked: who are you?");
  const messages = [{ role: "user", content: "who are you?" }];
  assert.deepEqual(heard, [["POST", "/api/chat", "llama3", messages]]);
});

test("among several preachers, one has to be named", async () => {
  const place = realm("two", voice(), preacher("thoth"), preacher("osiris"));
  await assert.rejects(ask(place), /which spiritual preacher\? Here: thoth, osiris/);
  await assert.rejects(ask(place, "nobody"), /which spiritual preacher/);
  assert.equal(await ask(place, "osiris"), "you asked: who are you?");
});

test("what is missing is said", async () => {
  const closed = http.createServer();
  await new Promise<void>((ready) => {
    closed.listen(0, "127.0.0.1", ready);
  });
  const nobody = `http://127.0.0.1:${(closed.address() as AddressInfo).port}`;
  await new Promise((done) => {
    closed.close(done);
  });
  const cases: [beings: object[], said: RegExp][] = [
    [[], /Here: nobody/],
    [[voice(), preacher("p", { model: undefined })], /"p" has no "model"/],
    [[voice(), preacher("p", { "speaks-through": undefined })], /no "speaks-through"/],
    [[preacher("p")], /no demonic entity here/],
    [[voice(), voice(), preacher("p")], /several demonic entities here/],
    [[voice(), preacher("p", { model: "x" })], /"voice" at http.*: model 'x' not found/],
    [[{ ...voice(), address: nobody }, preacher("p")], /"voice" at .*: ECONNREFUSED/],
  ];
  for (const [i, [beings, said]] of cases.entries()) {
    await assert.rejects(ask(realm(`missing-${i}`, ...beings)), said);
  }
});

test("the address: its own, then the server it lives in, then where ollama listens", () => {
  const at = (config: object) => addressOf(new DemonicEntity({ "summon-name": "x", ...config }));
  assert.equal(at({ address: "http://a", vessel: { server: "http://b" } }), "http://a");
  assert.equal(at({ vessel: { server: "http://b" } }), "http://b");
  assert.equal(at({ vessel: { daemon: "ollama.service" } }), "http://127.0.0.1:11434");
  assert.throws(() => at({ address: "file:///etc" }), /not an http address/);
});

test("the command line: the answer on stdout, a failure on stderr", async () => {
  const run = (...args: string[]) =>
    promisify(execFile)(process.execPath, ["src/main.ts", "--ask", "hello", ...args]);
  const place = realm("cli", voice(), preacher("thoth"));
  assert.deepEqual(await run(place), { stdout: "you asked: hello\n", stderr: "" });
  await assert.rejects(run(place, "--preacher", "x"), {
    code: 1,
    stdout: "",
    stderr: "which spiritual preacher? Here: thoth\n",
  });
});
