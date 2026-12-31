/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { BeingExistance } from "./being-existance.ts";
import { banish, FundamentalInformation } from "./fundamental-information.ts";

export class LiaisonStigma extends FundamentalInformation {
  static readonly ALL: LiaisonStigma[] = [];

  readonly members: FundamentalInformation[] = [];

  constructor(...args: ConstructorParameters<typeof FundamentalInformation>) {
    super(...args);
    LiaisonStigma.ALL.push(this);
  }

  override destructor(): void {
    banish(LiaisonStigma.ALL, this);
    super.destructor();
  }

  // who may join; every kind of liaison narrows it
  memberPrinciple(item: unknown): boolean {
    return item instanceof BeingExistance;
  }

  invite(target: FundamentalInformation): boolean {
    if (!this.memberPrinciple(target)) {
      return false;
    }
    if (!this.members.includes(target)) {
      this.members.push(target);
    }
    return true;
  }

  relegate(target: FundamentalInformation): boolean {
    return banish(this.members, target);
  }
}
