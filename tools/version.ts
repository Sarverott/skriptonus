/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// One version for the whole project: package.json says it, the other manifests follow.
//   npm version minor --no-git-tag-version   raises it, then runs this by itself
//   node tools/version.ts [--check]          writes the others, or only says which are behind
import fs from "node:fs";

const PLACES: Record<string, RegExp> = {
  "CITATION.cff": /(?<=^version: ).+$/m,
  "lib/blood/package.blood": /(?<=^ {4}version: ").+(?="$)/m,
  "lib/dotnet/Skriptonus/Skriptonus.csproj": /(?<=<Version>).+(?=<\/Version>)/,
  "lib/java/pom.xml": /(?<=<artifactId>skriptonus<\/artifactId>\n {2}<version>).+(?=<\/version>)/,
  "lib/python/pyproject.toml": /(?<=^version = ").+(?="$)/m,
  "lib/ruby/skriptonus.gemspec": /(?<=^ {2}gem\.version = ").+(?="$)/m,
  "pyproject.toml": /(?<=^version = ").+(?="$)/m,
  "uv.lock": /(?<=^name = "skriptonus"\nversion = ").+(?="$)/m,
};

/** Files whose version differs from package.json; `write` brings them up to it. */
export function behind(write = false): string[] {
  const { version } = JSON.parse(fs.readFileSync("package.json", "utf8")) as { version: string };
  return Object.entries(PLACES).flatMap(([file, place]) => {
    const text = fs.readFileSync(file, "utf8");
    if (!place.test(text)) {
      throw new Error(`no version found in ${file}`);
    }
    const next = text.replace(place, version);
    if (next === text) {
      return [];
    }
    if (write) {
      fs.writeFileSync(file, next);
    }
    return [file];
  });
}

if (import.meta.main) {
  const check = process.argv.includes("--check");
  const files = behind(!check);
  for (const file of files) {
    console.log(`${check ? "behind" : "written"}: ${file}`);
  }
  process.exitCode = check && files.length > 0 ? 1 : 0;
}
