/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import path from "node:path";
import { AbsolutFormula, DemonicEntity } from "./creatorium/_index.ts";
import { type Branch, branches, exploreRealmBranch } from "./realm-tree-branching.ts";
import { type Debug, silence } from "./small-cosmic-debugger.ts";
import { DEFAULT_SEED, type Seed } from "./universe-initialisation-mechanics.ts";
import type { Vitality } from "./vessels.ts";

/** One universe: a directory read as a tree of summoned entities. */
export class Realm {
  readonly singularityPath: string;
  readonly seed: Seed;
  readonly universe = new AbsolutFormula({ "summon-name": "universe" });
  readonly ygdrasilion: { rootSheme: Branch; branchShematics: Branch[] };

  private constructor(singularityPath: string, seed: Seed, debug: Debug) {
    this.singularityPath = singularityPath;
    this.seed = seed;
    const rootSheme = exploreRealmBranch(singularityPath, seed, debug);
    this.ygdrasilion = { rootSheme, branchShematics: [...branches(rootSheme)] };
  }

  /** The Demonic Entities of this realm and those who descend from them, in the order of the tree. */
  demons(): DemonicEntity[] {
    return this.ygdrasilion.branchShematics
      .flatMap((branch) => (branch.summon ? [branch.summon, ...branch.with] : branch.with))
      .map((summoned) => summoned.instance)
      .filter((instance) => instance instanceof DemonicEntity);
  }

  /** Asks all of them at once whether they are alive. */
  async vitality(): Promise<{ demon: DemonicEntity; vitality: Vitality }[]> {
    return Promise.all(
      this.demons().map(async (demon) => ({ demon, vitality: await demon.vitality() })),
    );
  }

  static theBigBang(startPath: string, seed: Seed = DEFAULT_SEED, debug: Debug = silence): Realm {
    debug("BEG");
    const realm = new Realm(path.resolve(startPath), seed, debug);
    debug("END");
    return realm;
  }
}
