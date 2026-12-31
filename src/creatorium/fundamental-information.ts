/*
  SKRIPTONUS - application core system, for code poets, fans of darkness and very futuristic projects, initially target skeleton for Anubis project
  Copyright (C) 2022 Sett Sarverott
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
