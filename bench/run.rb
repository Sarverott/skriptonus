# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# ruby bench/run.rb once|load   (the protocol is in run.ts)

require "json"
require "skriptonus"

BATCH = 200
CLOCK = -> { Process.clock_gettime(Process::CLOCK_MONOTONIC, :nanosecond) }

def round_of(seconds, &ask)
  start = now = CLOCK.call
  stop = start + (seconds * 1e9).to_i
  calls = 0
  while now < stop
    BATCH.times(&ask)
    calls += BATCH
    now = CLOCK.call
  end
  (now - start).fdiv(calls)
end

kernel = Skriptonus::Kernel.new
if ARGV[0] == "once"
  puts kernel.parent_of("gateway-kirk")
else
  questions = {
    parentOf: ->(_) { kernel.parent_of("gateway-kirk") },
    descendsFrom: ->(_) { kernel.descends_from?("authoritar-deity", "fundamental-information") },
    draftSigil: ->(_) { kernel.draft_sigil("spiritual-preacher") },
    timestampEncode: ->(_) { kernel.timestamp_encode(1_798_700_000_000) },
    ipacOctet: ->(_) { kernel.ipac_octet(171) }
  }
  puts JSON.generate(questions.transform_values { |ask|
    round_of(0.5, &ask)
    Array.new(7) { round_of(0.15, &ask) }
  })
end
