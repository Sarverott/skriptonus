/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import com.sarverott.skriptonus.Kernel;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.function.Supplier;

/** Run once|load (the protocol is in ../run.ts). */
public class Run {
    static final int BATCH = 200;
    static long kept = 0;

    static double round(Supplier<Object> ask, double seconds) {
        long start = System.nanoTime();
        long end = start + (long) (seconds * 1e9);
        long now = start;
        long calls = 0;
        while (now < end) {
            for (int i = 0; i < BATCH; i++) {
                kept += ask.get().hashCode();
            }
            calls += BATCH;
            now = System.nanoTime();
        }
        return (double) (now - start) / calls;
    }

    public static void main(String[] args) {
        var kernel = new Kernel();
        if (args[0].equals("once")) {
            System.out.println(kernel.parentOf("gateway-kirk"));
            return;
        }
        var questions = new LinkedHashMap<String, Supplier<Object>>();
        questions.put("parentOf", () -> kernel.parentOf("gateway-kirk"));
        questions.put(
                "descendsFrom",
                () -> kernel.descendsFrom("authoritar-deity", "fundamental-information"));
        questions.put("draftSigil", () -> kernel.draftSigil("spiritual-preacher"));
        questions.put("timestampEncode", () -> kernel.timestampEncode(1798700000000L));
        questions.put("ipacOctet", () -> kernel.ipacOctet(171));
        var lines = new ArrayList<String>();
        questions.forEach(
                (name, ask) -> {
                    round(ask, 0.5);
                    var rounds = new ArrayList<Double>();
                    for (int i = 0; i < 7; i++) {
                        rounds.add(round(ask, 0.15));
                    }
                    lines.add("\"" + name + "\": " + rounds);
                });
        System.out.println("{" + String.join(", ", lines) + "}");
        System.exit(kept == 0 ? 1 : 0);
    }
}
