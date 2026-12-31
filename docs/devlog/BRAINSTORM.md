# BRAINSTORM

Open questions. Answer in [ORDERS.md](ORDERS.md); a word is enough when the lean is right.

## Q1. What does an entity do first?

Today a summoned entity has a name and a config, and no behaviour. Which one comes
alive first?

*Lean:* Demonic Entity as a container: its sigil file names an image, and the realm
reports through dockerode whether it runs. Reading only; starting and stopping later.

## Q2. How far should Blood go?

(a) only the kernel, translated from TypeScript; (b) the kernel translated, and the parts
that touch the world written in Blood by hand; (c) everything in Blood, TypeScript gone.

*Lean:* (a) now, (b) once Blood keeps compatibility between versions. (c) would mean
giving up the class tree, because Blood has no inheritance.

## Q3. What happens to `services/` and `scripts/`?

73 of the files in `src/`, `services/` and `scripts/` were empty before this phase. The
names form a map, explained by `services/.omnis.cfg`. Keep the empty tree, or keep the
map as a document and create each folder when its first code arrives?

*Lean:* the second, with `.omnis.cfg` moved into `docs/` untouched.

## Q4. Which licence?

`LICENSE` and the README say Artistic License 2.0, `pyproject.toml` says MIT, and so does
`package.json` on `restart-attempt-2`. The other projects of the trio are MIT.

*Lean:* MIT, for one licence across the trio. It is Sett's work and Sett's choice.

## Q5. The old branches on GitHub

`developement` (with the old spelling), `snapshot-of-master`, `snapshot-of-devbranch`,
`recall-engine-dev`, `restart-attempt-2`.

*Lean:* a tag `archive/<name>` on the tip of each, then delete the branch. No commit is lost.

## Q6. The Python side

`pyproject.toml` lists 27 packages and `poetry.lock` pins them; every `main.py` is empty.

*Lean:* the same as with npm: move the list to the devlog, bring Python back with its
first code. Not touched yet, because the request named JavaScript and TypeScript.
