/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { BeingExistance } from "./being-existance.ts";
import { LiaisonStigma } from "./liaison-stigma.ts";

export class InquisitionGuild extends LiaisonStigma {
  override memberPrinciple(item: unknown): boolean {
    return item instanceof BeingExistance;
  }
}
