// Best One-Line Roast of AI Agents Wins — entry program (Node 22, standard library only).
// Writes the single-sentence roast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is one sentence, 94 characters: a support-ticket churn joke aimed at the
// overhyped-agent billing loop, not at chatbots, hallucinations or job losses.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROAST =
  'It solved the ticket, closed the ticket, reopened the ticket — then billed us for the journey.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ROAST, 'utf8');
console.log(`wrote entry.txt (${ROAST.length} chars)`);
