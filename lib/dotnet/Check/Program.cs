/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// Compares the SDK with the answers of TypeScript. Usage: Check <answers.tsv>
using Skriptonus;

using var kernel = new Kernel();
var wrong = 0;
var count = 0;
foreach (var line in File.ReadLines(args[0]))
{
    var cell = line.Split('\t');
    var said = cell[0] switch
    {
        "parentOf" => kernel.ParentOf(cell[1]),
        "descendsFrom" => kernel.DescendsFrom(cell[1], cell[2]) ? "true" : "false",
        "draftSigil" => kernel.DraftSigil(cell[1]),
        "timestampEncode" => kernel.TimestampEncode(long.Parse(cell[1])),
        "ipacOctet" => kernel.IpacOctet(byte.Parse(cell[1])),
        _ => throw new InvalidDataException(line),
    };
    count++;
    if (said != cell[^1])
    {
        wrong++;
        Console.Error.WriteLine($"{line} but said {said}");
    }
}
try
{
    kernel.DraftSigil("ż-ó");
    wrong++;
    Console.Error.WriteLine("a name outside ASCII was taken");
}
catch (ArgumentException)
{
    // as it should be
}
Console.WriteLine($"{count} answers, {wrong} wrong");
return wrong == 0 && count > 0 ? 0 : 1;
