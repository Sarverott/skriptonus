/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { BeingExistance } from "./being-existance.ts";
import { banish } from "./fundamental-information.ts";

export class RegularPerson extends BeingExistance {
  static readonly ALL: RegularPerson[] = [];

  constructor(...args: ConstructorParameters<typeof BeingExistance>) {
    super(...args);
    RegularPerson.ALL.push(this);
  }

  override destructor(): void {
    banish(RegularPerson.ALL, this);
    super.destructor();
  }
}
