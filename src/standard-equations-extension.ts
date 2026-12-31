/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import fs from "node:fs";
import path from "node:path";
import { interfaceCharCoding, ipacOctet, timestampEncode } from "./kernel/ministry.ts";

export const JSONs = {
  ext(name: string): boolean {
    return path.extname(name) === ".json";
  },
  /** The parsed file, or null when its text is not JSON. */
  load(filepath: string): unknown {
    const text = fs.readFileSync(filepath, "utf8");
    return JSONs.verify(text) ? JSON.parse(text) : null;
  },
  save(filepath: string, context: unknown): void {
    fs.writeFileSync(filepath, JSON.stringify(context));
  },
  verify(text: string): boolean {
    try {
      JSON.parse(text);
      return true;
    } catch {
      return false;
    }
  },
};

class Fibonacci {
  last = 1;
  beforeLast = 1;
  next(): void {
    const tmp = this.last;
    this.last += this.beforeLast;
    this.beforeLast = tmp;
  }
}

// Shifts every character by the key letter that the Fibonacci walk points at.
// The walk runs in JavaScript numbers and loses exactness after 78 steps; that
// is part of the result, so old texts still open. An ornament, not cryptography.
function fibonacciShift(data: string, key: string, direction: 1 | -1): string {
  const fib = new Fibonacci();
  let out = "";
  for (let i = 0; i < data.length; i++) {
    let code = data.charCodeAt(i) + direction * key.charCodeAt(fib.last % key.length);
    if (code < 0) {
      code += 256;
    } else if (direction === 1 && code > 255) {
      code -= 256;
    }
    out += String.fromCharCode(code);
    fib.next();
  }
  return out;
}

export const ROCKCRYPTs = {
  Fibonacci,
  purpleLightTimekeeper: (data: string, key: string) => fibonacciShift(data, key, -1),
  timekeepLightPurpler: (data: string, key: string) => fibonacciShift(data, key, 1),
};

function wholeNumberWithin(value: number, highest: number, what: string): number {
  if (!Number.isInteger(value) || value < 0 || value > highest) {
    throw new RangeError(`${what}: expected a whole number from 0 to ${highest}, got ${value}`);
  }
  return value;
}

export const MINISTRs = {
  timestampEncode(n: number): string {
    return timestampEncode(wholeNumberWithin(n, Number.MAX_SAFE_INTEGER, "timestamp"));
  },
  interfaceCharCoding(data: number): string {
    return interfaceCharCoding(wholeNumberWithin(data, 63, "interface character"));
  },
  /** An IPv4 address in 8 characters. */
  ipac(ipAddress: string): string {
    const octets = ipAddress.split(".");
    if (octets.length !== 4 || !octets.every((octet) => /^\d{1,3}$/.test(octet))) {
      throw new RangeError(`not an IPv4 address: ${ipAddress}`);
    }
    return octets.map((o) => ipacOctet(wholeNumberWithin(Number(o), 255, "octet"))).join("");
  },
  /** A MAC address in 8 characters. */
  maco(macAddress: string): string {
    const digits = macAddress.replaceAll(":", "");
    if (!/^[0-9a-f]{12}$/i.test(digits)) {
      throw new RangeError(`not a MAC address: ${macAddress}`);
    }
    const quarters = [...digits].flatMap((digit) => {
      const value = Number.parseInt(digit, 16);
      return [value % 4, Math.floor(value / 4)];
    });
    let output = "";
    for (let i = 0; i < quarters.length; i += 3) {
      const [low = 0, middle = 0, high = 0] = quarters.slice(i, i + 3);
      output += interfaceCharCoding(low + middle * 4 + high * 16);
    }
    return output;
  },
};

export const RANDSTRs = {
  fromMatrix(
    length = 9,
    matrix = "qwertyuiopasdfghjklzxcvbnm1234567890QWERTYUIOPASDFGHJKLZXCVBNM_-.#@",
  ): string {
    let out = "";
    for (let i = 0; i < length; i++) {
      out += matrix.charAt(Math.floor(Math.random() * matrix.length));
    }
    return out;
  },
  /** From `first` up to, and without, `last`: as in the three older variants of this function. */
  betweenChars(length = 15, first = "!", last = "~"): string {
    const from = first.charCodeAt(0);
    const span = last.charCodeAt(0) - from;
    let out = "";
    for (let i = 0; i < length; i++) {
      out += String.fromCharCode(Math.floor(Math.random() * span) + from);
    }
    return out;
  },
};
