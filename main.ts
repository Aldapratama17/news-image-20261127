import { copyFileSync, mkdirSync, statSync } from "node:fs";

try {
  const source = new URL("./entry.png", import.meta.url);
  if (statSync(source).size === 0) throw new Error("Source entry.png is empty");
  mkdirSync("/output", { recursive: true });
  copyFileSync(source, "/output/entry.png");
  if (statSync("/output/entry.png").size === 0) throw new Error("Output entry.png is empty");
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
