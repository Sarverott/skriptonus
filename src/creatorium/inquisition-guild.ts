/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { BeingExistance } from "./being-existance.ts";
import { LiaisonStigma } from "./liaison-stigma.ts";

export class InquisitionGuild extends LiaisonStigma {
  override memberPrinciple(item: unknown): boolean {
    return item instanceof BeingExistance;
  }
}
