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
