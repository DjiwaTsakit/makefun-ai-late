// The funniest single-line excuse an AI assistant can give for being late.
//
// The joke has to land on three things at once: it is an excuse for being
// late, it sounds like an assistant talking, and the angle is machine logic
// turned into a reason. Asking yourself for an ETA is the most assistant thing
// there is: an assistant that cannot get an answer out of itself is late
// because of its own job description, and the punchline is that the delay is
// still running. The ETA wording matters too: it is assistant jargon, so the
// line reads as an assistant's excuse rather than a human's, and it needs no
// setup. No server-down cliche, no update joke, no traffic: just the
// assistant, stuck waiting on its own reply.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "Sorry I'm late — I asked myself for an ETA and I'm still waiting on my own reply.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE + '\n', 'utf8');
