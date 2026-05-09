#!/usr/bin/env node

import path from "node:path";
import { generate } from "./generate.js";

const args = process.argv.slice(2);

function printUsage(): void {
	console.log(`
genappicons - Generate iOS app icon sets from SVG

Usage:
  genappicons <input.svg> [options]

Options:
  --output, -o <dir>   Output directory (default: ./output)
  --legacy             Generate full legacy icon set (all sizes)
                       Default: modern single 1024x1024 (Xcode 15+)
  --help, -h           Show this help

Examples:
  genappicons icon.svg
  genappicons icon.svg -o ./MyApp/Assets.xcassets
  genappicons icon.svg --legacy -o ./MyApp/Assets.xcassets
`);
}

function parseArgs(args: string[]): { svgPath: string; outputDir: string; legacy: boolean } | null {
	if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
		return null;
	}

	let svgPath = "";
	let outputDir = "./output";
	let legacy = false;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i]!;
		if (arg === "--output" || arg === "-o") {
			outputDir = args[++i] ?? outputDir;
		} else if (arg === "--legacy") {
			legacy = true;
		} else if (!arg.startsWith("-")) {
			svgPath = arg;
		}
	}

	if (!svgPath) return null;

	return { svgPath: path.resolve(svgPath), outputDir: path.resolve(outputDir), legacy };
}

async function main(): Promise<void> {
	const parsed = parseArgs(args);
	if (!parsed) {
		printUsage();
		process.exit(parsed === null && args.length > 0 ? 0 : 1);
	}

	console.log(`\nGenerating ${parsed.legacy ? "legacy" : "modern"} iOS app icons from: ${parsed.svgPath}\n`);

	const assetDir = await generate(parsed);

	console.log(`\nDone! Icon set created at: ${assetDir}`);
	console.log("Copy this folder into your Xcode project's Assets.xcassets directory.\n");
}

main().catch((err: Error) => {
	console.error(`Error: ${err.message}`);
	process.exit(1);
});
