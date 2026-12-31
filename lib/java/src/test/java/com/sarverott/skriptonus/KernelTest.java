/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
package com.sarverott.skriptonus;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;

class KernelTest {
    private final Kernel kernel = new Kernel();

    @Test
    void answersAsTypeScript() throws Exception {
        for (String line : Files.readAllLines(Path.of("../../build/answers.tsv"))) {
            String[] cell = line.split("\t", -1);
            String said =
                    switch (cell[0]) {
                        case "parentOf" -> kernel.parentOf(cell[1]);
                        case "descendsFrom" -> "" + kernel.descendsFrom(cell[1], cell[2]);
                        case "draftSigil" -> kernel.draftSigil(cell[1]);
                        case "timestampEncode" -> kernel.timestampEncode(Long.parseLong(cell[1]));
                        case "ipacOctet" -> kernel.ipacOctet(Integer.parseInt(cell[1]));
                        default -> throw new AssertionError(line);
                    };
            assertEquals(cell[cell.length - 1], said, line);
        }
    }

    @Test
    void refusesWhatHasNoAnswer() {
        assertThrows(IllegalArgumentException.class, () -> kernel.draftSigil("ż-ó"));
        assertThrows(IllegalArgumentException.class, () -> kernel.ipacOctet(256));
        assertThrows(IllegalArgumentException.class, () -> kernel.timestampEncode(-1));
        assertEquals("de", kernel.draftSigil("demonic-entity"), "and goes on");
    }
}
