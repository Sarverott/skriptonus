/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { LiaisonStigma } from "./liaison-stigma.ts";
import { RegularPerson } from "./regular-person.ts";

export class CultSect extends LiaisonStigma {
  override memberPrinciple(item: unknown): boolean {
    return item instanceof RegularPerson;
  }
}
