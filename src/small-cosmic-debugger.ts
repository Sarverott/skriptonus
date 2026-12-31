/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// The voice of the realm: what it says while it grows.
const COLORS = {
  black: 0,
  red: 1,
  green: 2,
  yellow: 3,
  blue: 4,
  magenta: 5,
  cyan: 6,
  white: 7,
} as const;

export type Color = keyof typeof COLORS;
export type DebugStatus = "BEG" | "END" | "log" | "ring" | "error";
export type Debug = (status: DebugStatus, ...message: unknown[]) => void;

export function colors(place?: "front" | "back", color?: Color): string {
  if (!place || !color) {
    return "\x1b[0m";
  }
  return `\x1b[${place === "front" ? 3 : 4}${COLORS[color]}m`;
}

function label(text: string, color: Color): string {
  return colors("back", color) + colors("front", "black") + text.toUpperCase() + colors();
}

export const silence: Debug = () => {};

/** Says only what was refused, one plain line each. */
export function refusals(print: (line: string) => void = console.error): Debug {
  return (status, ...message) => {
    if (status === "ring" || status === "error") {
      print(`skriptonus: ${message.join(" ")}`);
    }
  };
}

export function cosmicDebugger(
  patient: string,
  print: (...line: unknown[]) => void = console.error,
): Debug {
  const header = `${colors("front", "red")} <~ ${colors("back", "white")}${patient.toUpperCase()}${colors("back", "black")} ~> ${colors()}`;
  let beginning = performance.now();
  return (status, ...message) => {
    switch (status) {
      case "BEG":
        beginning = performance.now();
        print(header, `PROGRAM STARTS in ${Date.now()} millisecond of UNIXUS era`);
        break;
      case "END":
        print(
          header,
          `PROGRAM STOPS in ${Date.now()} millisecond of UNIXUS era, after ${Math.round(performance.now() - beginning)} ms`,
        );
        break;
      case "log":
        print(header, label("info", "green"), ":;$", ...message);
        break;
      case "ring":
        print(header, label("alert", "yellow"), ":;$", ...message);
        break;
      case "error":
        print(header, label("issue", "red"), ":;$", ...message);
        break;
    }
  };
}
