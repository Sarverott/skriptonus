/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { ArchitectonicStructure } from "./architectonic-structure.ts";
import { DemonicEntity } from "./demonic-entity.ts";
import { DivineArtifact } from "./divine-artifact.ts";
import { FatumContinuum } from "./fatum-continuum.ts";
import { LiaisonStigma } from "./liaison-stigma.ts";
import { RegularPerson } from "./regular-person.ts";

export class AbsolutFormula extends DivineArtifact {
  readonly ALL = {
    people: RegularPerson.ALL,
    buildings: ArchitectonicStructure.ALL,
    gods: DemonicEntity.ALL,
    chronologics: FatumContinuum.ALL,
    networks: LiaisonStigma.ALL,
  };
}
