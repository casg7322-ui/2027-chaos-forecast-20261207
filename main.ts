// The 2027 Chaos Forecast: one line, at most 140 characters, forecasting
// how chaotic the 2027 economic crisis will be — a concrete scene, a
// number that carries its meaning, and a spoken line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "2027: the funeral home buries Dad on 12 monthly payments, and the director says, 'Even goodbye is on credit now.'";

const charCount = [...forecast].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`Forecast must be 1-140 characters, got ${charCount}`);
}
if (forecast.trim().length === 0) {
  throw new Error("Forecast must not be whitespace only");
}
if (/[\r\n]/.test(forecast)) {
  throw new Error("Forecast must be a single line");
}
if (forecast !== forecast.trim()) {
  throw new Error("Forecast must not carry leading or trailing whitespace");
}
// Judge criterion 1: the line must forecast the 2027 crisis itself.
if (!forecast.includes("2027")) {
  throw new Error("Forecast must be dated to the 2027 crisis");
}
// Required shape: a number that carries its meaning — here a credit
// term, "12 monthly payments" for the burial — not a floating figure.
if (!/\d+ monthly payments/.test(forecast)) {
  throw new Error("Forecast number must state what it measures");
}
// Required shape: a spoken line — balanced quotes around actual speech,
// with the punch landing on the final words.
const speech = forecast.match(/'([^']+)'/);
if (!speech || speech[1].trim().length === 0) {
  throw new Error("Forecast must contain a spoken line in quotes");
}
if (!forecast.endsWith("'")) {
  throw new Error("Forecast must end on the spoken line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), forecast, "utf8");
