/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
*/
import { DivineArtifact } from "./divine-artifact.ts";
import { banish } from "./fundamental-information.ts";
import type { TempleUnion } from "./temple-union.ts";

export class ArchitectonicStructure extends DivineArtifact {
  static readonly ALL: ArchitectonicStructure[] = [];

  union: TempleUnion | null = null;

  constructor(...args: ConstructorParameters<typeof DivineArtifact>) {
    super(...args);
    ArchitectonicStructure.ALL.push(this);
  }

  override destructor(): void {
    banish(ArchitectonicStructure.ALL, this);
    super.destructor();
  }

  setupUnion(union: TempleUnion): void {
    this.union = union;
  }
}
