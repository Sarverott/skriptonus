/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import type { u64 } from "./numbers.ts";

// least significant digit first, the way it was written in 2022
export function timestampEncode(n: u64): string {
  const matrix = "qwertyuiopasdfghjklzxcvbnm1234567890";
  let out = "";
  let rest = n;
  while (rest > 0) {
    out += matrix.charAt(rest % matrix.length);
    rest = Math.floor(rest / matrix.length);
  }
  return out;
}

// 0..63 into one character; callers check the range
export function interfaceCharCoding(data: u64): string {
  const matrix = ".0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_";
  return matrix.charAt(data);
}

export function ipacOctet(octet: u64): string {
  return interfaceCharCoding(octet % 16) + interfaceCharCoding(Math.floor(octet / 16));
}
