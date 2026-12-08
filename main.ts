// Prediction: Solana's Lowest Price in the Next 24 Hours — make.fun entry.
//
// Writes one short Solana 24h-low call to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The call: SOL's 24h low is $51.96. Checked live 8 Dec 2026 ~21:45 WIB:
// SOL $59.77, 24h -1.8%, 7d -19.0% (7d range $53.95-$73.65), while BTC
// bounced +1.2% in the last 24h — SOL lags the bounce. The Dec 4 flush
// printed $52.10, so $51.96 breaks that flush low on forced selling.
// The crowd clusters $56.20-$57.90 around the Dec 6 low $56.49; this
// call is bolder and names the exact level it breaks.
//
// Fixed string, deterministic: no network, no randomness, no clock.
// 105 characters on one line, inside the 1-180 gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL 24h low $51.96: SOL lags BTC's +1.2% bounce, down 19% on the week, breaks the Dec 4 $52.10 flush low.";

function gateCheck(text) {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < 1 || chars > 180) return `length ${chars} outside 1-180`;
  if (bytes > 180) return `byte length ${bytes} over 180`;
  if (text.trim().length === 0) return "only whitespace";
  if (text.includes("\n")) return "must be a single line";
  if (text.endsWith(" ") || text.endsWith("\n")) return "trailing whitespace";
  if (!text.includes("$51.96")) return "missing the forecast price";
  if (!text.includes("$52.10")) return "missing the broken level";
  return null;
}

const problem = gateCheck(CALL);
if (problem) throw new Error(`forecast fails the gate: ${problem}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

const saved = readFileSync(outPath, "utf8");
if (saved !== CALL) throw new Error("entry.txt does not match the forecast");
if (Buffer.byteLength(saved) !== Buffer.byteLength(CALL))
  throw new Error(
    `entry.txt byte length ${Buffer.byteLength(saved)} != forecast ${Buffer.byteLength(CALL)}`,
  );
const savedProblem = gateCheck(saved);
if (savedProblem) throw new Error(`saved entry fails the gate: ${savedProblem}`);
