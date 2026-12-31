/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { BeingExistance } from "./being-existance.ts";
import { banish } from "./fundamental-information.ts";

export class DemonicEntity extends BeingExistance {
  static readonly ALL: DemonicEntity[] = [];

  constructor(...args: ConstructorParameters<typeof BeingExistance>) {
    super(...args);
    DemonicEntity.ALL.push(this);
  }

  override destructor(): void {
    banish(DemonicEntity.ALL, this);
    super.destructor();
  }
}
