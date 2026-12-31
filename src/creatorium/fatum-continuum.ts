/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { banish, FundamentalInformation } from "./fundamental-information.ts";

export class FatumContinuum extends FundamentalInformation {
  static readonly ALL: FatumContinuum[] = [];

  constructor(...args: ConstructorParameters<typeof FundamentalInformation>) {
    super(...args);
    FatumContinuum.ALL.push(this);
  }

  override destructor(): void {
    banish(FatumContinuum.ALL, this);
    super.destructor();
  }
}
