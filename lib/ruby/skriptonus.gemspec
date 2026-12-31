# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

Gem::Specification.new do |gem|
  gem.name = "skriptonus"
  gem.version = "0.2.0"
  gem.summary = "The kernel of Skriptonus, as WebAssembly"
  gem.authors = ["Sett Sarverott"]
  gem.license = "Apache-2.0"
  gem.homepage = "https://github.com/Sarverott/skriptonus"
  gem.metadata = { "github_repo" => "https://github.com/Sarverott/skriptonus" }
  gem.required_ruby_version = ">= 3.2"
  # kernel.wasm, LICENSE and NOTICE are put here by `task sdk:ruby`
  gem.files = ["lib/skriptonus.rb", "lib/skriptonus/kernel.wasm", "README.md", "LICENSE", "NOTICE"]
  gem.add_dependency "wasmtime", ">= 40", "< 51"
end
