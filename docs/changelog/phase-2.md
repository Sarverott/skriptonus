<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Phase 2: what Sett said

Word for word, moved from `ORDERS.md` and `INQUIRIES.md`.

## 2026-12-31, the answers to Q1, Q2, Q3, Q5, Q6

> # Q1
>
> i think that Demonic Entity should comes alive first
> it is sort of daemon, server, vm and container personified program
> AI agent can be for example Spiritual Preacher but it requires Demonic Entity like ollama or llama-cpp or liteLLM proxy etc.
> i hope you got that idea
>
> # Q3
>
> sure, do your Lean idea
>
> # Q2
>
> we want to remain in typescript - language blood is early, i found it week ago and understanding of it is at junior level. for me knowing already more than 10 programming languages and crazy amounts of frameworks gives me chance to accelerate onboarding and i saved 1 year of newbies period substitute when 0 language they know, but still my comfort zone is what i can ensure at first look if the logic is fine and structure fits my expectations
>
> yet i feel stronger in writting in assembler for intel 8080 than in codes in blood.
>
> compiled releasing products should be prepared first from typescript to blod then compiling of blood
>
> also maybe move that `build/blood/` into `src/.blood/` or if it will fits here better `lib/blood/` and write there all that is required in standard well-handled project of Blood language
>
> # Q5
>
> Lean approach is perfect - tag `archive/<name>` on the tip of each, then delete the branch
>
> less mess, all is secured, more productive and clean development this brings
>
> # Q6
>
> Lean approach, but replace poetry with uvs

**Read as:**

- **Q1:** a Demonic Entity is a program with a person's face: a daemon, a server, a virtual
  machine or a container. An AI agent is another pillar, for example a Spiritual Preacher, and
  it needs a Demonic Entity to speak through (ollama, llama.cpp, a LiteLLM proxy).
- **Q2:** people write TypeScript. A compiled product goes TypeScript, Blood, binary.
  The package lives in `lib/blood/`, because `src/` is what people write.
- **Q3:** the map is `docs/chambers.md`; folders come back with their first code.
- **Q5:** done, as tags `archive/<name>`.
- **Q6:** uv in place of Poetry; the list of packages is in the scrapnote of the drafts.

## 2026-12-31, the request for automations

> # routines, automations and other related with flow items
>
> functions worth to add:
> - creation of issues on github per each Q and other like that
> - splitting branching management into dev-named-branch-per-feacher like pattern: PR from `dev-<username>/<type>/<feacher>` to `dev/<USERNAME>`
> - project managing with grouped steps and phases, integration milestones on github
> - dependabot threated as another member, daily checks, allowed PRs auto-merging into `dev/dependabot`, at least weekly automated adoption of them by copilot of github (here he is named Jarvis)
> - version bumping and syncing
> - tagging and releasing with docs published
> - full extensive tests and checks with codeQL, snyk and security analizers at testing branch only
> - publishing into NPM, docker, githubs packages (as many as we can - npm package, container, java package wrapped, whatever they have there) as first then outside ones uses artefacts once we produced so no additional work is done
> - tumblr post, x.com post and blogger post after release is been made
> - lots of badges for readme
>
> let's bring some functionality we were previously made ourself while other projects lately
>
>
> - https://github.com/Sarverott/gitrecon
> - https://github.com/Sarverott/P-jol-roll
> - https://github.com/radiokociamuzyka/save-my-chat
> - https://github.com/Sarverott/blacksmith-organization-system
> - https://github.com/Sarverott/amoorion
> - https://github.com/Sarverott/Sarverott
> - https://github.com/Sarverott/juststreamsound
> - https://github.com/Sarverott/snet-all-G-manager

## 2026-12-31, the answer to Q8, and the licences

> i think i will give you "yes" for your Q8 there. also i see `LICENSES` and for it i made gist https://gist.github.com/Sarverott/dc35532009e9f0ebb22c82dbcfde057b - store them there as submodule of gist under path `docs/LICENSES/*` so it remains visible and does not bring us extensive chaos here.

**Read as:**

- **Q8:** `"speaks-through"` in the sigil file of the preacher names the entity; ollama first.
- **Licences:** the texts are in the gist, and the gist is the submodule `docs/LICENSES`.

## 2026-12-31, the answers to Q10 and Q9

> # Q10
>
> compiled WebAssembly from blood we want to use for Maven, NuGet and RubyGems integration like SDK or API or something like that - it can be leaved in `lib/*`
>
> # Q9
>
> bring it to discussion leaved in github

**Read as:**

- **Q10:** the kernel compiled from Blood to WebAssembly, and around it an SDK each for Maven,
  NuGet and RubyGems, in `lib/`.
- **Q9:** not decided yet; it is talked over in GitHub Discussions first.

## 2026-12-31, about merging

> your own PRs you made there you can merge on your own for now (that per-feacher) and leave me checks when you PR `dev/Cleo` to development.

## 2026-12-31, the request for measurements, documentation and platforms

> make comparitions tests of eficiencies, record usage of machine resources and else across all of it, later on we can place that into `docs/raports/` where we analises logs, sizes, cpu and ram usage etc. in jupyter notebook that also can be parsed there to marimo for readthedocs presentations. there will be all that packages compared in the result. did you readed that repo where i place separed from this docs about skriptonus? if yes than let's write some explaining that all docs in our docs (proper markdown, usage of mermaid graphs and other patents like that, jupyter notebook for examples based tutorials step by step in python - i forgot about another package integration, make for us simpified wrapper of our compiled release binaries and wasms). besides webassembly we want to make it able been lounched on 32bit and 64bit cpus both AMD/intel and ARM architecture for macos, couple linux distros, android, chromeos and windows, but we can place it in our specs

**Read as:**

- **Measurements:** `bench/` measures, `docs/raports/data/` keeps the numbers, the notebook
  `docs/raports/efficiency.ipynb` explains them, and marimo pages are made from it for Read the Docs.
- **Documentation:** `docs/guide/`, written from the canvas and the page titles of
  `documentation_of_skriptonus` and from what the code does; a tutorial in `docs/tutorials/`.
- **Python:** `lib/python/`, one package around the compiled program, the library and the WebAssembly.
- **Platforms:** the specification `platforms` says what is promised, the change `platforms` what is to be built.
