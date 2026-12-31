<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Skriptonus for Ruby

The pure kernel of [Skriptonus](https://github.com/Sarverott/skriptonus): the genealogy of the
pillars, their sigils, and two encodings. It is written in TypeScript, translated to Blood and
compiled to WebAssembly; this package only carries it. It runs in [Wasmtime](https://wasmtime.dev/).

`skriptonus`, in [GitHub Packages](https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-rubygems-registry). Ruby 3.2 or newer.

```ruby
require "skriptonus"
kernel = Skriptonus::Kernel.new
kernel.parent_of("demonic-entity")                       # "being-existance"
kernel.descends_from?("guarding-idol", "demonic-entity") # true
kernel.draft_sigil("demonic-entity")                     # "de"
```

Draft names are plain ASCII; anything else is refused. Every answer is compared with TypeScript.
