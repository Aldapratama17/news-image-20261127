import { copyFileSync, mkdirSync, statSync } from "node:fs";

try {
  const source = new URL("./entry.png", import.meta.url);
  const output = "/output/entry.png";
  const sourceStat = statSync(source);
  if (!sourceStat.isFile()) throw new Error("Source entry.png is not a file");
  const sourceSize = sourceStat.size;
  if (sourceSize === 0) throw new Error("Source entry.png is empty");
  mkdirSync("/output", { recursive: true });
  copyFileSync(source, output);
  const outputSize = statSync(output).size;
  if (outputSize === 0 || outputSize !== sourceSize) throw new Error("Output entry.png is empty or incomplete");
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
