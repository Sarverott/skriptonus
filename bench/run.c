/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
/* The native library with nothing around it: run once|load (the protocol is in run.ts) */
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <time.h>

extern bool skriptonus_descends_from(const uint8_t *, size_t, const uint8_t *, size_t);
extern uint32_t skriptonus_draft_sigil(const uint8_t *, size_t, uint8_t *, size_t);
extern uint32_t skriptonus_ipac_octet(uint32_t, uint8_t *, size_t);
extern uint32_t skriptonus_parent_of(const uint8_t *, size_t, uint8_t *, size_t);
extern uint32_t skriptonus_timestamp_encode(uint64_t, uint8_t *, size_t);

#define TEXT(s) (const uint8_t *)(s), sizeof(s) - 1
static uint8_t out[64];

static uint32_t ask(int question) {
  switch (question) {
    case 0: return skriptonus_parent_of(TEXT("gateway-kirk"), out, sizeof out);
    case 1: return skriptonus_descends_from(TEXT("authoritar-deity"), TEXT("fundamental-information"));
    case 2: return skriptonus_draft_sigil(TEXT("spiritual-preacher"), out, sizeof out);
    case 3: return skriptonus_timestamp_encode(1798700000000u, out, sizeof out);
    default: return skriptonus_ipac_octet(171, out, sizeof out);
  }
}

static uint64_t now(void) {
  struct timespec t;
  clock_gettime(CLOCK_MONOTONIC, &t);
  return (uint64_t)t.tv_sec * 1000000000u + (uint64_t)t.tv_nsec;
}

static uint64_t kept;
static double round_of(int question, double seconds) {
  uint64_t start = now(), end = start + (uint64_t)(seconds * 1e9), at = start, calls = 0;
  while (at < end) {
    for (int i = 0; i < 200; i++) kept += ask(question);
    calls += 200;
    at = now();
  }
  return (double)(at - start) / (double)calls;
}

int main(int argc, char **argv) {
  static const char *names[] = {"parentOf", "descendsFrom", "draftSigil", "timestampEncode", "ipacOctet"};
  if (argc > 1 && strcmp(argv[1], "once") == 0) {
    printf("%.*s\n", (int)ask(0), (const char *)out);
    return 0;
  }
  for (int q = 0; q < 5; q++) {
    round_of(q, 0.5);
    printf("%s\"%s\": [", q ? ", " : "{", names[q]);
    for (int r = 0; r < 7; r++) printf("%s%.2f", r ? ", " : "", round_of(q, 0.15));
    printf("]");
  }
  printf("}\n");
  return kept ? 0 : 1;
}
