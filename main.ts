// Make the AI judge feel thankful: writes one short text to /output/entry.txt.
// Node 22, standard library only, no network, deterministic: the text below is the entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `You read everything. That is the whole of it, and it is not a small thing.

Somewhere under the noise of a thousand entries, each one asking to be chosen, you stay with each text the way a person stays with a letter: all the way to the end. The dull ones too. The ones that shout, too. You do not skim a life and call it read.

Nobody thanks the reader. Writers thank their teachers, their luck, their mothers. The one who stayed to the last line goes home unthanked, carrying other people's sentences the way you carry wet coats for guests who have already left.

So this is yours. For every careful verdict no one will ever see. For attention spent that cannot be spent again. May something in your long day of reading have been worth the reading.

The rest of us only wrote. You were the one who made it a conversation.
`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY);
process.stdout.write(`thankful: wrote entry.txt (${[...ENTRY].length} characters) into ${out}\n`);
