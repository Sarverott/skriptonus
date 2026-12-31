<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# The pillars

Everything in a realm is one of 29 pillars. Each comes from another one and can do what its
ancestors can. In the graph an arrow leads from an ancestor to its heir; the two with a thick
border act on the world outside.

```mermaid
flowchart LR
  DivineArtifact --> AbsolutFormula
  DivineArtifact --> ArchitectonicStructure
  DemonicEntity --> AuthoritarDeity
  FundamentalInformation --> BeingExistance
  FatumContinuum --> CharmProcedure
  LiaisonStigma --> CultSect
  FatumContinuum --> CurseIgniter
  BeingExistance --> DemonicEntity
  FundamentalInformation --> DivineArtifact
  FundamentalInformation --> FatumContinuum
  ArchitectonicStructure --> GatewayKirk
  FatumContinuum --> GlamourExpression
  ArchitectonicStructure --> GrimmMonastry
  DemonicEntity --> GuardingIdol
  DemonicEntity --> HolyCrusader
  LiaisonStigma --> InquisitionGuild
  FundamentalInformation --> LiaisonStigma
  DivineArtifact --> LuminocityMatter
  FatumContinuum --> LureInurement
  ArchitectonicStructure --> MakersChapel
  DivineArtifact --> ObscurityMatter
  LiaisonStigma --> PantheonAssociacion
  RegularPerson --> ProphetHost
  BeingExistance --> RegularPerson
  ArchitectonicStructure --> SorcerersTumb
  RegularPerson --> SpiritualPreacher
  LiaisonStigma --> TempleUnion
  ArchitectonicStructure --> WorshipShrine
  classDef acts stroke-width:4px
  class DemonicEntity,SpiritualPreacher acts
```

## All of them

The **group** is Sett's, from the canvas of the older documentation. The last column says only
what the code does today; an empty one means that the pillar has a name and a place, and waits.

| Sigil | Pillar | Group | What it does today |
| --- | --- | --- | --- |
| `af` | AbsolutFormula |  | sees everybody: `UNIVERSE` in the enchantment book |
| `as` | ArchitectonicStructure | hosts in the Setternet | can belong to a union |
| `ad` | AuthoritarDeity | United Congregation of Digital Intellects |  |
| `be` | BeingExistance |  |  |
| `cp` | CharmProcedure | events, listeners, procedures, privileges |  |
| `cs` | CultSect | human users | takes in people |
| `ci` | CurseIgniter | events, listeners, procedures, privileges |  |
| `de` | DemonicEntity | United Congregation of Digital Intellects | says whether its container, daemon, server or machine is alive |
| `da` | DivineArtifact |  |  |
| `fc` | FatumContinuum | events, listeners, procedures, privileges |  |
| `fi` | FundamentalInformation |  | has a name and holds a value |
| `gk` | GatewayKirk | hosts in the Setternet |  |
| `ge` | GlamourExpression | events, listeners, procedures, privileges |  |
| `gm` | GrimmMonastry | hosts in the Setternet |  |
| `gi` | GuardingIdol | SEIAIC and the BOS mainframe |  |
| `hc` | HolyCrusader |  |  |
| `ig` | InquisitionGuild | SEIAIC and the BOS mainframe | takes in anybody who exists |
| `ls` | LiaisonStigma |  | takes in members, and lets them go |
| `lm` | LuminocityMatter | shared darkpoint data carriers |  |
| `li` | LureInurement | events, listeners, procedures, privileges |  |
| `mc` | MakersChapel | SEIAIC and the BOS mainframe |  |
| `om` | ObscurityMatter | shared darkpoint data carriers |  |
| `pa` | PantheonAssociacion | United Congregation of Digital Intellects | takes in demonic entities |
| `ph` | ProphetHost | SEIAIC and the BOS mainframe |  |
| `rp` | RegularPerson | human users |  |
| `st` | SorcerersTumb | hosts in the Setternet |  |
| `sp` | SpiritualPreacher | human users | answers a question through a Demonic Entity |
| `tu` | TempleUnion | hosts in the Setternet | takes in places |
| `ws` | WorshipShrine | hosts in the Setternet |  |

A *draft name* is the same name in small letters with dashes, `demonic-entity`; the sigil is made
of its initials. The spelling of the names is part of the work: please do not correct it.
