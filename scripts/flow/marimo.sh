#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The reports of docs/raports/ as marimo: a notebook in Python that can be edited, and a page.
# Usage: marimo.sh <directory>   (inside `uv run --group docs`)
set -euo pipefail
out="${1:?directory}"
mkdir -p "$out"
for notebook in docs/raports/*.ipynb; do
  name=$(basename "$notebook" .ipynb)
  marimo convert "$notebook" --output "$out/$name.py"
  # marimo draws a graph only when it is asked by name
  python - "$out/$name.py" <<'END'
import re
import sys
from pathlib import Path

page = Path(sys.argv[1])
fence = re.compile(r'mo\.md\(r"""((?:(?!""").)*?)```mermaid\n(.*?)```(.*?)"""\)', re.S)
drawn = r'mo.vstack([mo.md(r"""\1"""), mo.mermaid(r"""\2"""), mo.md(r"""\3""")])'
text, found = fence.subn(drawn, page.read_text())
if "```mermaid" in text:
    raise SystemExit(f"{page}: a graph was left as text")
page.write_text(text)
END
  marimo check "$out/$name.py"
  marimo export html "$out/$name.py" --output "$out/$name.html" --no-include-code --force
done
