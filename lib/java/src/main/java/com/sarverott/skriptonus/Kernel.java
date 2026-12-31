/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
package com.sarverott.skriptonus;

import com.dylibso.chicory.runtime.Instance;
import com.dylibso.chicory.wasm.Parser;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;

/** The kernel of Skriptonus. It lives in WebAssembly, and nothing native is installed. */
public final class Kernel {
    private static final int FIRST_ROOM = 64;
    private final Instance instance;

    public Kernel() {
        try (InputStream wasm = Kernel.class.getResourceAsStream("skriptonus-kernel.wasm")) {
            instance = Instance.builder(Parser.parse(wasm.readAllBytes())).build();
        } catch (IOException error) {
            throw new UncheckedIOException(error);
        }
        call("__wasm_call_ctors");
    }

    /** The draft name of the pillar it comes from; empty for the first one and for strangers. */
    public synchronized String parentOf(String draft) {
        try (Text name = new Text(draft)) {
            return answer("skriptonus_parent_of", name.at, name.length);
        }
    }

    public synchronized boolean descendsFrom(String draft, String ancestor) {
        try (Text name = new Text(draft);
                Text other = new Text(ancestor)) {
            return call("skriptonus_descends_from", name.at, name.length, other.at, other.length) == 1;
        }
    }

    /** The initials of a draft name: "demonic-entity" is "de". */
    public synchronized String draftSigil(String draft) {
        try (Text name = new Text(draft)) {
            return answer("skriptonus_draft_sigil", name.at, name.length);
        }
    }

    public synchronized String timestampEncode(long moment) {
        if (moment < 0) {
            throw new IllegalArgumentException("a moment is not negative: " + moment);
        }
        return answer("skriptonus_timestamp_encode", moment);
    }

    public synchronized String ipacOctet(int octet) {
        if (octet < 0 || octet > 255) {
            throw new IllegalArgumentException("not an octet: " + octet);
        }
        return answer("skriptonus_ipac_octet", octet);
    }

    private long call(String name, long... args) {
        long[] said = instance.export(name).apply(args);
        return said == null || said.length == 0 ? 0 : said[0];
    }

    private String answer(String name, long... args) {
        int size = FIRST_ROOM;
        while (true) {
            long[] all = java.util.Arrays.copyOf(args, args.length + 2);
            long out = call("blood_alloc", size, 16);
            all[args.length] = out;
            all[args.length + 1] = size;
            try {
                int length = (int) call(name, all);
                if (length <= size) {
                    return new String(
                            instance.memory().readBytes((int) out, length), StandardCharsets.US_ASCII);
                }
                size = length;
            } finally {
                call("blood_free", out, all[args.length + 1]);
            }
        }
    }

    /** A text lent to the kernel. */
    private final class Text implements AutoCloseable {
        final int length;
        final long at;
        private final int room;

        Text(String value) {
            if (!StandardCharsets.US_ASCII.newEncoder().canEncode(value)) {
                throw new IllegalArgumentException("a draft name is plain ASCII: " + value);
            }
            byte[] bytes = value.getBytes(StandardCharsets.US_ASCII);
            length = bytes.length;
            room = Math.max(1, length);
            at = call("blood_alloc", room, 16);
            instance.memory().write((int) at, bytes);
        }

        @Override
        public void close() {
            call("blood_free", at, room);
        }
    }
}
