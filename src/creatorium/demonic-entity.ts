/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { lookInto, readVessel, type Vitality } from "../vessels.ts";
import { BeingExistance } from "./being-existance.ts";
import { banish } from "./fundamental-information.ts";

/** A program with a face of its own: a daemon, a server, a virtual machine or a container. */
export class DemonicEntity extends BeingExistance {
  static readonly ALL: DemonicEntity[] = [];

  constructor(...args: ConstructorParameters<typeof BeingExistance>) {
    super(...args);
    DemonicEntity.ALL.push(this);
  }

  /** Whether the body named by "vessel" in the sigil file is alive. Looks, and changes nothing. */
  async vitality(): Promise<Vitality> {
    const vessel = readVessel(this.config.vessel);
    return typeof vessel === "string" ? { state: "unknown", detail: vessel } : lookInto(vessel);
  }

  override destructor(): void {
    banish(DemonicEntity.ALL, this);
    super.destructor();
  }
}
