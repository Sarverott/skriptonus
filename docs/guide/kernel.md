<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# The kernel and its carriers

The part of Skriptonus that touches nothing outside itself is its **kernel**:
[`src/kernel/`](https://github.com/Sarverott/skriptonus/blob/development/src/kernel). It is written once, in TypeScript. Everything else is made from it.

```mermaid
flowchart TD
  TS["src/kernel/*.ts<br>written by people"] -->|tools/ts-to-blood.ts| BL["lib/blood/kernel.blood"]
  BL -->|native| PR["program"]
  BL -->|native| LI["library"]
  BL -->|WebAssembly| WA["skriptonus-kernel.wasm"]
  LI --> PY["lib/python"]
  WA --> PY
  WA --> JA["lib/java"]
  WA --> NE["lib/dotnet"]
  WA --> RB["lib/ruby"]
  TS --> NP["the npm package"]
  TS -.->|1352 answers| CH{"every carrier<br>must give the same"}
  CH -.-> PY & JA & NE & RB
```

[Blood](https://github.com/anomalyco/blood) is a young language that compiles to small programs.
The translator knows only a part of TypeScript, and refuses the rest with file, line and column,
because a guess would be a wrong answer somewhere later.

## Five questions

| Question | `demonic-entity`, for example |
| --- | --- |
| parent of | `being-existance` |
| descends from | `being-existance`: yes |
| draft sigil | `de` |
| timestamp encode | a moment as short text |
| IPAC octet | a number from 0 to 255 as two signs |

## Which package to take

```mermaid
flowchart TD
  Q{"Where do you need it?"} -->|a shell script| A["the compiled program"]
  Q -->|JavaScript| B["npm: skriptonus"]
  Q -->|Python| C["the wheel for your machine,<br>else the one for any"]
  Q -->|Java, .NET, Ruby| D["the package of that language"]
  Q -->|anything else| E["the .wasm file; it needs nothing from its host"]
```

Speed, memory and size are compared in [What each kernel costs](../raports/efficiency.ipynb).
How to call the `.wasm` by yourself is written in
[`lib/blood/wasm.blood`](https://github.com/Sarverott/skriptonus/blob/development/lib/blood/wasm.blood), and
[`tools/wasm-kernel.ts`](https://github.com/Sarverott/skriptonus/blob/development/tools/wasm-kernel.ts) is a short example.
