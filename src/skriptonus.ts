/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { EventEmitter } from "node:events";
import seed from "./seed-of-realm.json" with { type: "json" };

export interface Enchantments {
  "summon-name"?: string;
  [key: string]: unknown;
}

export class Skriptonus extends EventEmitter {
  /** Every name given by baptism and not yet excommunicated. */
  static readonly nameChronicle = new Set<string>();

  readonly config: Enchantments;
  readonly location: string | null;
  readonly name: string;

  constructor(enchantments: Enchantments = {}, spellPath: string | null = null) {
    super();
    this.config = enchantments;
    this.location = spellPath;
    this.name = enchantments["summon-name"] ?? Skriptonus.executeBaptism();
  }

  static executeBaptism(random: () => number = Math.random): string {
    const syllables = seed.namebase.vocabularity.split("-");
    let name = "";
    while (name === "" || Skriptonus.nameChronicle.has(name)) {
      name = "";
      const length = random() * seed.namebase.basiccounting;
      for (let i = 0; i < length; i++) {
        name += syllables[Math.floor(random() * syllables.length)];
      }
    }
    Skriptonus.nameChronicle.add(name);
    return name;
  }

  static throwExcommunication(name: string): void {
    Skriptonus.nameChronicle.delete(name);
  }
}
