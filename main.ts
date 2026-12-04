import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-280 chars, not only whitespace.
// One specific BTC/USD price for Dec 5 14:00 UTC + a sentence or two of
// reasoning. Winner-study rounds 3-4: premise is fresh — no BTC price-call
// premise in used-premises.md (0 hits for bitcoin/btc/price), and this
// competition is blind-round, so no board texts to collide with. Different
// from our BTC 24h race work (a trading strategy, not a price-call text).
// Shells copied: date-first definite call from the brief itself —
// "$<price> <date>: <reason>"; two-beat escalation from the Break Production
// winners — setup (the flush), then the turn (support held). Concrete
// object: the $51,000 level, the 12.5% drop, the $51,035 low. Countable
// absurdity: n/a for a forecast — instead concrete numbers carry it
// (12.5%, $51,035, $51,000-$52,100, 12 hours). Two beats: the drop / the
// base holding. Kicker: "If $51,000 breaks, $49,000 comes fast." (8 words),
// ends on the risk, never explains. Length: 174 chars, 62.1% of the 280
// gate (target 50-65%). Price data grounded live: CoinGecko Dec 4 04:11 UTC
// — BTC $51,896, 24h low $51,035, 24h high $59,236, -12.47% in 24h, flat
// $52,131 -> $52,136 over the last 12h (basing $51,000-$52,100).
// Verified before bundling: check-draft.py static PASS and --run PASS
// (174 chars, 174 bytes, no trailing newline); ran once with node into a
// temp dir and the entry matches byte for byte. Gemini (flash-lite)
// reviewed this file and found NO BUGS.
// Length is counted in code points ([...ENTRY].length), single line.
const MAX_CHARS = 280;

const ENTRY =
  "$52,400 Dec 5, 14:00 UTC. BTC fell 12.5% to $51,035, then held $51,000-$52,100 for 12 hours: the flush is spent, buyers defend $51,000. If $51,000 breaks, $49,000 comes fast.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
