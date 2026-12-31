/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// How a Spiritual Preacher speaks through a Demonic Entity. The one language so far is ollama's.
import type { DemonicEntity } from "./creatorium/demonic-entity.ts";

const OLLAMA = "http://127.0.0.1:11434";

/** Where to talk to an entity: its "address", or its vessel when that is a server. */
export function addressOf(demon: DemonicEntity): string {
  const { address, vessel } = demon.config as { address?: unknown; vessel?: { server?: unknown } };
  const place = address ?? vessel?.server ?? OLLAMA;
  if (typeof place !== "string" || !/^https?:\/\//.test(place)) {
    throw new Error(`the address of "${demon.name}" is not an http address`);
  }
  return place;
}

/** What ollama says: one JSON object in each line. */
async function* listen(answer: Response): AsyncGenerator<{ content?: string; error?: string }> {
  const decoder = new TextDecoder();
  let rest = "";
  for await (const chunk of answer.body ?? []) {
    rest += decoder.decode(chunk, { stream: true });
    const lines = rest.split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines.filter((each) => each.trim() !== "")) {
      const { message, error } = JSON.parse(line);
      yield { content: message?.content, error };
    }
  }
  if (rest.trim() !== "") {
    const { message, error } = JSON.parse(rest);
    yield { content: message?.content, error };
  }
}

/** The answer, piece by piece as it is spoken. */
export async function* converse(
  demon: DemonicEntity,
  model: string,
  question: string,
): AsyncGenerator<string> {
  const host = addressOf(demon);
  const body = JSON.stringify({ model, messages: [{ role: "user", content: question }] });
  try {
    const answer = await fetch(new URL("/api/chat", host), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
    });
    for await (const { content, error } of listen(answer)) {
      if (error !== undefined) {
        throw new Error(error);
      }
      yield content ?? "";
    }
    if (!answer.ok) {
      throw new Error(`HTTP ${answer.status}`);
    }
  } catch (error) {
    const { message, cause } = error as Error;
    const deeper = cause as { code?: string; message?: string } | undefined;
    const why = deeper?.code ?? deeper?.message ?? message;
    throw new Error(`"${demon.name}" at ${host}: ${why}`, { cause: error });
  }
}
