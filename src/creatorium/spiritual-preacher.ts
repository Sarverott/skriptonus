/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { converse } from "../speech.ts";
import type { DemonicEntity } from "./demonic-entity.ts";
import { RegularPerson } from "./regular-person.ts";

/** An AI agent. It has no voice of its own, and speaks through a Demonic Entity. */
export class SpiritualPreacher extends RegularPerson {
  /** Finds, among the demons given, the one named by "speaks-through" in the sigil file. */
  voice(demons: DemonicEntity[]): DemonicEntity {
    const name = this.config["speaks-through"];
    if (typeof name !== "string") {
      throw new Error(`"${this.name}" has no "speaks-through" in the sigil file`);
    }
    const [demon, another] = demons.filter((each) => each.name === name);
    if (!demon || another) {
      const many = another ? "several demonic entities" : "no demonic entity";
      throw new Error(`"${this.name}" speaks through "${name}", and ${many} here has that name`);
    }
    return demon;
  }

  /** One question; the answer comes piece by piece. Nothing is remembered between questions. */
  async *answer(question: string, demons: DemonicEntity[]): AsyncGenerator<string> {
    const { model } = this.config;
    if (typeof model !== "string") {
      throw new Error(`"${this.name}" has no "model" in the sigil file`);
    }
    yield* converse(this.voice(demons), model, question);
  }
}
