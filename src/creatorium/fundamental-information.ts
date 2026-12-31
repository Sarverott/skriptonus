/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import { Skriptonus } from "../skriptonus.ts";

/** Takes an item out of a register; false when it was not there. */
export function banish<T>(register: T[], item: T): boolean {
  const place = register.indexOf(item);
  if (place < 0) {
    return false;
  }
  register.splice(place, 1);
  return true;
}

export class FundamentalInformation extends Skriptonus {
  data: unknown = null;

  get value(): unknown {
    return this.data;
  }
  set value(indata: unknown) {
    this.data = indata;
  }

  /** JavaScript never calls this by itself: whoever ends an existence calls it. */
  destructor(): void {
    Skriptonus.throwExcommunication(this.name);
    this.removeAllListeners();
  }
}
