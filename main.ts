// Bitcoin Prediction Price Tomorrow — entry program.
//
// Writes one short forecast to entry.txt: a definite Bitcoin price in US
// dollars for the close of 6 December 2026 (the day after entries close on
// 5 December 2026), plus the reasoning behind that number.
//
// Grounding, as of the build on 3 December 2026 (~14:35 UTC):
//   - BTC traded near $53,400, down about 11% on the day.
//   - The 3 December crash printed an intraday low of $52,033 on Coinbase
//     ($52,000 on Bitstamp) after US post-quantum cryptography warnings
//     (NSA / Cloudflare) hit a market already fearful ahead of the Fed's
//     9 December rate decision; the 2 December close was $58,935.
//   - $52,000 held twice as support during the sell-off, while $60,000
//     (the prior week's closes) broke and turned into overhead resistance.
// The call: the flush clears leverage, $52,000 holds, and dip buyers drive
// an oversold bounce. A 38% retracement of the $59,700 -> $52,000 drop
// lands at $54,900, which is where the close is called. A daily close
// below $52,000 would prove the call wrong and open $50,000.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes 6 Dec 2026 at $54,900. The 3 Dec crash to $52,033 " +
  "(-11% on post-quantum warnings) flushed leverage and $52,000 held " +
  "twice, so buyers drive an oversold bounce: a 38% retracement of the " +
  "$59,700-$52,000 drop is $54,900. Wrong if a close below $52,000 " +
  "opens $50,000.";

function outputDir(): string {
  const dir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    "output";
  return dir;
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, FORECAST, "utf8");
// The grader reads outputs as another user: leave the file this program
// owns world-readable. Never chmod the output directory itself.
chmodSync(outFile, 0o644);
