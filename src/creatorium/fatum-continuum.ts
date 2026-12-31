/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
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
