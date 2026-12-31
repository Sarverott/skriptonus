# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

require "wasmtime"

module Skriptonus
  # The kernel of Skriptonus. It lives in WebAssembly. One kernel serves one thread at a time.
  class Kernel
    FIRST_ROOM = 64

    def initialize
      engine = Wasmtime::Engine.new
      wasm = Wasmtime::Module.from_file(engine, File.join(__dir__, "skriptonus", "kernel.wasm"))
      @instance = Wasmtime::Instance.new(Wasmtime::Store.new(engine), wasm)
      @memory = @instance.export("memory").to_memory
      call("__wasm_call_ctors")
    end

    # The draft name of the pillar it comes from; empty for the first one and for strangers.
    def parent_of(draft) = lend(draft) { |name| answer("skriptonus_parent_of", *name) }

    def descends_from?(draft, ancestor)
      lend(draft) do |name|
        lend(ancestor) { |other| call("skriptonus_descends_from", *name, *other) == 1 }
      end
    end

    # The initials of a draft name: "demonic-entity" is "de".
    def draft_sigil(draft) = lend(draft) { |name| answer("skriptonus_draft_sigil", *name) }

    def timestamp_encode(moment)
      raise ArgumentError, "not a moment: #{moment}" unless (0...2**63).cover?(moment)

      answer("skriptonus_timestamp_encode", moment)
    end

    def ipac_octet(octet)
      raise ArgumentError, "not an octet: #{octet}" unless (0..255).cover?(octet)

      answer("skriptonus_ipac_octet", octet)
    end

    private

    def call(name, *args) = @instance.invoke(name, *args)

    def room(size)
      at = call("blood_alloc", size, 16)
      yield at
    ensure
      call("blood_free", at, size) if at
    end

    def lend(text)
      raise ArgumentError, "a draft name is plain ASCII: #{text}" unless text.ascii_only?

      room([text.bytesize, 1].max) do |at|
        @memory.write(at, text)
        yield [at, text.bytesize]
      end
    end

    def answer(name, *args, size: FIRST_ROOM)
      length = 0
      said = room(size) do |out|
        length = call(name, *args, out, size)
        @memory.read(out, length).force_encoding("UTF-8") if length <= size
      end
      said || answer(name, *args, size: length)
    end
  end
end
