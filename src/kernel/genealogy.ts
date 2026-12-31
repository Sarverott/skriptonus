/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// Who descends from whom, as plain data and pure functions.
// The classes of creatorium/ say the same thing with `extends`; tests/genealogy.test.ts
// keeps the two equal. This form exists because Blood has no inheritance.
// Everything in kernel/ stays inside the subset that tools/ts-to-blood.ts understands.

export function parentOf(draft: string): string {
  switch (draft) {
    case "gateway-kirk":
    case "grimm-monastry":
    case "makers-chapel":
    case "sorcerers-tumb":
    case "worship-shrine":
      return "architectonic-structure";
    case "demonic-entity":
    case "regular-person":
      return "being-existance";
    case "authoritar-deity":
    case "guarding-idol":
    case "holy-crusader":
      return "demonic-entity";
    case "absolut-formula":
    case "architectonic-structure":
    case "luminocity-matter":
    case "obscurity-matter":
      return "divine-artifact";
    case "charm-procedure":
    case "curse-igniter":
    case "glamour-expression":
    case "lure-inurement":
      return "fatum-continuum";
    case "being-existance":
    case "divine-artifact":
    case "fatum-continuum":
    case "liaison-stigma":
      return "fundamental-information";
    case "cult-sect":
    case "inquisition-guild":
    case "pantheon-associacion":
    case "temple-union":
      return "liaison-stigma";
    case "prophet-host":
    case "spiritual-preacher":
      return "regular-person";
    default:
      return "";
  }
}

export function descendsFrom(draft: string, ancestor: string): boolean {
  let current = draft;
  while (current !== "") {
    if (current === ancestor) {
      return true;
    }
    current = parentOf(current);
  }
  return false;
}
