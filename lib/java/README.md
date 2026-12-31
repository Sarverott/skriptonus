<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Skriptonus for the JVM

The pure kernel of [Skriptonus](https://github.com/Sarverott/skriptonus): the genealogy of the
pillars, their sigils, and two encodings. It is written in TypeScript, translated to Blood and
compiled to WebAssembly; this package only carries it. It runs in [Chicory](https://chicory.dev/), so nothing native is installed.

`com.sarverott:skriptonus`, in [GitHub Packages](https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-apache-maven-registry). Java 17 or newer.

```java
var kernel = new Kernel();
kernel.parentOf("demonic-entity");                      // "being-existance"
kernel.descendsFrom("guarding-idol", "demonic-entity"); // true
kernel.draftSigil("demonic-entity");                    // "de"
```

Draft names are plain ASCII; anything else is refused. Every answer is compared with TypeScript.
