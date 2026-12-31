/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// demonic-entity: de
export function draftSigil(draft: string): string {
  let sigil = "";
  let fresh = true;
  for (let i = 0; i < draft.length; i++) {
    const letter = draft.charAt(i);
    if (letter === "-") {
      fresh = true;
    } else if (fresh) {
      sigil += letter;
      fresh = false;
    }
  }
  return sigil;
}
