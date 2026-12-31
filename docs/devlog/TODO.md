# TODO

## Phase 1: a core that starts

- [x] branches `development` and `dev/Cleo`, locally
- [x] the core in TypeScript, with its 29 pillars and the realm tree
- [x] tests, with expected values taken from the old JavaScript
- [x] npm packages cut down to those in use
- [x] Blood installed on this machine; its skill read
- [x] the kernel translated to Blood, answers compared
- [x] devlog, agents' enclave, OpenSpec in `docs/openspec/`, Taskfile, `.github/`
- [x] push `development` and `dev/Cleo` to GitHub
- [ ] the workflow `checks.yml` seen passing on GitHub
- [ ] the old remote branches (Q5)

## Phase 3: Blood as a real target

- [x] Clang 16 or newer and lld on this machine (21.1.8)
- [x] the comparisons of `tests/blood.test.ts` as native code
- [ ] the same comparisons in a WebAssembly build
- [ ] Blood in the GitHub checks; until then `blood.test.ts` skips its comparison there
