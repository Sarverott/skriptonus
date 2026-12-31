/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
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
