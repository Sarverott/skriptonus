/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// Every pillar of the realm under its draft name. The sigil comes from the draft
// name (demonic-entity: de), the spell is the class name (DemonicEntity).
import { AbsolutFormula } from "./absolut-formula.ts";
import { ArchitectonicStructure } from "./architectonic-structure.ts";
import { AuthoritarDeity } from "./authoritar-deity.ts";
import { BeingExistance } from "./being-existance.ts";
import { CharmProcedure } from "./charm-procedure.ts";
import { CultSect } from "./cult-sect.ts";
import { CurseIgniter } from "./curse-igniter.ts";
import { DemonicEntity } from "./demonic-entity.ts";
import { DivineArtifact } from "./divine-artifact.ts";
import { FatumContinuum } from "./fatum-continuum.ts";
import { FundamentalInformation } from "./fundamental-information.ts";
import { GatewayKirk } from "./gateway-kirk.ts";
import { GlamourExpression } from "./glamour-expression.ts";
import { GrimmMonastry } from "./grimm-monastry.ts";
import { GuardingIdol } from "./guarding-idol.ts";
import { HolyCrusader } from "./holy-crusader.ts";
import { InquisitionGuild } from "./inquisition-guild.ts";
import { LiaisonStigma } from "./liaison-stigma.ts";
import { LuminocityMatter } from "./luminocity-matter.ts";
import { LureInurement } from "./lure-inurement.ts";
import { MakersChapel } from "./makers-chapel.ts";
import { ObscurityMatter } from "./obscurity-matter.ts";
import { PantheonAssociacion } from "./pantheon-associacion.ts";
import { ProphetHost } from "./prophet-host.ts";
import { RegularPerson } from "./regular-person.ts";
import { SorcerersTumb } from "./sorcerers-tumb.ts";
import { SpiritualPreacher } from "./spiritual-preacher.ts";
import { TempleUnion } from "./temple-union.ts";
import { WorshipShrine } from "./worship-shrine.ts";

export const PHILLARS = {
  "absolut-formula": AbsolutFormula,
  "architectonic-structure": ArchitectonicStructure,
  "authoritar-deity": AuthoritarDeity,
  "being-existance": BeingExistance,
  "charm-procedure": CharmProcedure,
  "cult-sect": CultSect,
  "curse-igniter": CurseIgniter,
  "demonic-entity": DemonicEntity,
  "divine-artifact": DivineArtifact,
  "fatum-continuum": FatumContinuum,
  "fundamental-information": FundamentalInformation,
  "gateway-kirk": GatewayKirk,
  "glamour-expression": GlamourExpression,
  "grimm-monastry": GrimmMonastry,
  "guarding-idol": GuardingIdol,
  "holy-crusader": HolyCrusader,
  "inquisition-guild": InquisitionGuild,
  "liaison-stigma": LiaisonStigma,
  "luminocity-matter": LuminocityMatter,
  "lure-inurement": LureInurement,
  "makers-chapel": MakersChapel,
  "obscurity-matter": ObscurityMatter,
  "pantheon-associacion": PantheonAssociacion,
  "prophet-host": ProphetHost,
  "regular-person": RegularPerson,
  "sorcerers-tumb": SorcerersTumb,
  "spiritual-preacher": SpiritualPreacher,
  "temple-union": TempleUnion,
  "worship-shrine": WorshipShrine,
} as const;

export type Draft = keyof typeof PHILLARS;

export {
  AbsolutFormula,
  ArchitectonicStructure,
  AuthoritarDeity,
  BeingExistance,
  CharmProcedure,
  CultSect,
  CurseIgniter,
  DemonicEntity,
  DivineArtifact,
  FatumContinuum,
  FundamentalInformation,
  GatewayKirk,
  GlamourExpression,
  GrimmMonastry,
  GuardingIdol,
  HolyCrusader,
  InquisitionGuild,
  LiaisonStigma,
  LuminocityMatter,
  LureInurement,
  MakersChapel,
  ObscurityMatter,
  PantheonAssociacion,
  ProphetHost,
  RegularPerson,
  SorcerersTumb,
  SpiritualPreacher,
  TempleUnion,
  WorshipShrine,
};
