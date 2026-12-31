/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// Run once|load (the protocol is in ../run.ts)
using System.Diagnostics;
using System.Text.Json;
using Skriptonus;

const int Batch = 200;
long kept = 0;
using var kernel = new Kernel();
if (args[0] == "once")
{
    Console.WriteLine(kernel.ParentOf("gateway-kirk"));
    return 0;
}
double Round(Func<object> ask, double seconds)
{
    var watch = Stopwatch.StartNew();
    long calls = 0;
    while (watch.Elapsed.TotalSeconds < seconds)
    {
        for (var i = 0; i < Batch; i++)
        {
            kept += ask() is string said ? said.Length : 1;
        }
        calls += Batch;
    }
    return watch.Elapsed.TotalNanoseconds / calls;
}
var questions = new Dictionary<string, Func<object>>
{
    ["parentOf"] = () => kernel.ParentOf("gateway-kirk"),
    ["descendsFrom"] = () => kernel.DescendsFrom("authoritar-deity", "fundamental-information"),
    ["draftSigil"] = () => kernel.DraftSigil("spiritual-preacher"),
    ["timestampEncode"] = () => kernel.TimestampEncode(1798700000000),
    ["ipacOctet"] = () => kernel.IpacOctet(171),
};
var found = new Dictionary<string, double[]>();
foreach (var (name, ask) in questions)
{
    Round(ask, 0.5);
    found[name] = [.. Enumerable.Range(0, 7).Select(_ => Round(ask, 0.15))];
}
Console.WriteLine(JsonSerializer.Serialize(found));
return kept > 0 ? 0 : 1;
