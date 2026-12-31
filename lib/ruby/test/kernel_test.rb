# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

require "minitest/autorun"
require "skriptonus"

class KernelTest < Minitest::Test
  def setup = @kernel = Skriptonus::Kernel.new

  def test_answers_as_typescript
    File.foreach(File.join(__dir__, "../../../build/answers.tsv"), chomp: true) do |line|
      name, *args, expected = line.split("\t", -1)
      said = case name
             when "parentOf" then @kernel.parent_of(*args)
             when "descendsFrom" then @kernel.descends_from?(*args).to_s
             when "draftSigil" then @kernel.draft_sigil(*args)
             when "timestampEncode" then @kernel.timestamp_encode(args[0].to_i)
             when "ipacOctet" then @kernel.ipac_octet(args[0].to_i)
             else flunk(line)
             end
      assert_equal expected, said, line
    end
  end

  def test_refuses_what_has_no_answer
    assert_raises(ArgumentError) { @kernel.draft_sigil("ż-ó") }
    assert_raises(ArgumentError) { @kernel.ipac_octet(256) }
    assert_raises(ArgumentError) { @kernel.timestamp_encode(-1) }
    assert_equal "de", @kernel.draft_sigil("demonic-entity"), "and goes on"
  end
end
