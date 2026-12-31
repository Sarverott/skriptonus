/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
using System.Text;
using Wasmtime;

namespace Skriptonus;

/// <summary>The kernel of Skriptonus. It lives in WebAssembly.</summary>
public sealed class Kernel : IDisposable
{
    private const int FirstRoom = 64;
    private readonly Engine engine = new();
    private readonly Store store;
    private readonly Instance instance;
    private readonly Memory memory;
    private readonly object turn = new();

    public Kernel()
    {
        using var wasm = typeof(Kernel).Assembly.GetManifestResourceStream("kernel.wasm")!;
        using var module = Module.FromStream(engine, "skriptonus-kernel", wasm);
        store = new Store(engine);
        instance = new Instance(store, module);
        memory = instance.GetMemory("memory")!;
        Call("__wasm_call_ctors");
    }

    /// <summary>The pillar it comes from; empty for the first one and for strangers.</summary>
    public string ParentOf(string draft) =>
        Lend(draft, (at, length) => Answer("skriptonus_parent_of", at, length));

    public bool DescendsFrom(string draft, string ancestor) =>
        Lend(draft, (at, length) => Lend(ancestor, (other, size) =>
            Call("skriptonus_descends_from", at, length, other, size) == 1));

    /// <summary>The initials of a draft name: "demonic-entity" is "de".</summary>
    public string DraftSigil(string draft) =>
        Lend(draft, (at, length) => Answer("skriptonus_draft_sigil", at, length));

    public string TimestampEncode(long moment)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(moment);
        return Answer("skriptonus_timestamp_encode", moment);
    }

    public string IpacOctet(byte octet) => Answer("skriptonus_ipac_octet", (int)octet);

    public void Dispose()
    {
        store.Dispose();
        engine.Dispose();
    }

    private int Call(string name, params ValueBox[] args) =>
        instance.GetFunction(name)!.Invoke(args) is int said ? said : 0;

    private T Lend<T>(string text, Func<int, int, T> use)
    {
        if (!Ascii.IsValid(text))
        {
            throw new ArgumentException($"a draft name is plain ASCII: {text}");
        }
        lock (turn)
        {
            var room = Math.Max(1, text.Length);
            var at = Call("blood_alloc", room, 16);
            try
            {
                Encoding.ASCII.GetBytes(text, memory.GetSpan(at, text.Length));
                return use(at, text.Length);
            }
            finally
            {
                Call("blood_free", at, room);
            }
        }
    }

    private string Answer(string name, params ValueBox[] args)
    {
        lock (turn)
        {
            for (var size = FirstRoom; ;)
            {
                var room = size;
                var at = Call("blood_alloc", room, 16);
                try
                {
                    var length = Call(name, [.. args, at, room]);
                    if (length <= room)
                    {
                        return Encoding.ASCII.GetString(memory.GetSpan(at, length));
                    }
                    size = length;
                }
                finally
                {
                    Call("blood_free", at, room);
                }
            }
        }
    }
}
