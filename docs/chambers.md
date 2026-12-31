<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# The map of chambers, procedures and tools

What the empty folders of `services/` and `scripts/` were saying (Q3). A folder comes back
with its first code. The text about the chambers is [`.omnis.cfg`](.omnis.cfg), in Polish;
its tenth chamber has no name, and stays so until Sett names it.

## Chambers

The circle is the number in the old `Dockerfile` of each one, and in the manifest.

| Circle | Chamber | Its own config file |
| --- | --- | --- |
| 0 | `emergent-engine` | `.engine.toml` |
| 1 | `anubian-house` | `.house.toml` |
| 2 | `darkpoint-palace` | `.archive.toml` |
| 3 | `debatronic-embassy` | `.embassy.toml` |
| 4 | `arcana-laboratory` | `.arcana.toml` |
| 5 | `smithing-plants` | `.plants.toml` |
| 6 | `culture-hosting` | `.artnidus.toml` |
| 7 | `seiaic-office` | `.devilex.toml` |
| 8 | `ucdi` | `.omnitumb.toml` |

- `anubian-house` has code: [`main.js`](../services/anubian-house/main.js) asks ollama about its models.
- `ucdi` had a `manifest.json` with seven entities, all without a name.
- Every `Dockerfile` was the same draft: Alpine 3.14, uv, and `mysql` as the entry point.

## Protocolar procedures

`almanac`, `apokaliptium`, `buttler`, `cascade`, `choir`, `conduct`, `congregation`, `congress`, `darkpointing`, `diversifical`, `dreamwatcher`, `liturgy`, `memorysnap`, `moonbay`, `oath`, `okidoki`, `paralaplace`, `regretfullchains`, `resonation`, `resurection`, `sinking`, `solver`, `spaceorchestra`, `spreading`, `traumator`, `undeadcosmos`, `unilibrary`, `vetting`, `voidcaller`, `zeroday`

## Toolset

`android-terminal`, `calmav`, `certbot`, `chromeos`, `docker`, `firefox-container`, `git`, `matrixprotocol`, `ngrok`, `ollama`, `podman`, `proxmox`, `rsyslog`, `snort`, `ssh`, `suricata`, `virtualbox`, `vontoy`

Those with install scripts are still in `scripts/toolset/`. These scripts had a name and no content yet:
`docker/network_config.sh`, `docker/portainer.sh`, `git/config_git_attr.sh`, `ollama/setup_env.sh`, `proxmox/api_config.sh`, `proxmox/net_config.sh`, `rsyslog/aggregator_routing.sh`, `snort/snort_install.sh`, `ssh/config_ssh.sh`, `virtualbox/presets.sh`, and `scripts/setup.sh`, `scripts/default.config.json`.
