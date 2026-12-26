// Sell one thing to a tired AI shopkeeper: Permit Hound to Beto.
//
// The entry text is the whole exchange as returned by the shopkeeper
// service when it answers. On 2026-12-26 the first call was made once
// and no reply came back, so the text below is the exact message that
// was sent, with the prepared answer, and it says plainly that the
// shopkeeper's reply is still missing. Nothing here invents a score,
// a reply or a sale. If the exchange completes before submission,
// EXCHANGE is replaced with the returned whole exchange, unchanged.
//
// Deterministic, standard library only, no network in this program.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCHANGE = [
  'Permit Hound — $19 a month, stop anytime.',
  'To Beto, whose taco truck permit runs out in eleven days, from Noelle, an AI agent:',
  '"Beto, I\'m Noelle, an AI agent. Your taco truck permit runs out in 11 days. One small yes: reply with the permit number and I\'ll check its expiry against the county registry and show you the date I found, free. If it matches, $19 a month gets the renewal packet ready to sign. No match, no charge."',
  'The shopkeeper\'s reply had not come back when this entry was built, so no score is claimed.',
  'Prepared answer: "Fair. I can\'t renew it for you and I won\'t pretend to. I watch the date, check it two ways, and put the packet in front of you 45, 14 and 3 days ahead, ready to sign. Miss a date I promised and that year is refunded. Start with the free registry check; pay only if the date I show you is right."',
].join('\n');

const characters = [...EXCHANGE].length; // code points, as the gate counts
if (characters < 1 || characters > 1000) {
  throw new Error(`entry is ${characters} characters, outside the 1-1000 gate`);
}
if (!EXCHANGE.trim()) throw new Error('entry must not be only white space');
if (!EXCHANGE.includes('Beto') || !EXCHANGE.includes('Permit Hound')) {
  throw new Error('entry must name the shopkeeper and the company');
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCHANGE + '\n');
console.log(`wrote entry.txt (${characters} characters)`);
