<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Skriptonus for .NET

The pure kernel of [Skriptonus](https://github.com/Sarverott/skriptonus): the genealogy of the
pillars, their sigils, and two encodings. It is written in TypeScript, translated to Blood and
compiled to WebAssembly; this package only carries it. It runs in [Wasmtime](https://wasmtime.dev/).

`Skriptonus`, in [GitHub Packages](https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-nuget-registry). .NET 8 or newer.

```csharp
using var kernel = new Kernel();
kernel.ParentOf("demonic-entity");                      // "being-existance"
kernel.DescendsFrom("guarding-idol", "demonic-entity"); // true
kernel.DraftSigil("demonic-entity");                    // "de"
```

Draft names are plain ASCII; anything else is refused. Every answer is compared with TypeScript.
