import sharp from "sharp";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { type IconEntry, modernIcons, legacyIcons, generateContentsJson } from "./icons.js";

export interface GenerateOptions {
	svgPath: string;
	outputDir: string;
	legacy?: boolean;
}

export async function generate(options: GenerateOptions): Promise<string> {
	const { svgPath, outputDir, legacy = false } = options;
	const icons = legacy ? legacyIcons : modernIcons;

	const assetDir = path.join(outputDir, "AppIcon.appiconset");
	await mkdir(assetDir, { recursive: true });

	const svgBuffer = await readFile(svgPath);

	for (const icon of icons) {
		const pixelSize = Math.round(icon.size * icon.scale);
		await sharp(svgBuffer)
			.resize(pixelSize, pixelSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
			.png()
			.toFile(path.join(assetDir, icon.filename));
		console.log(`  ${icon.filename} (${pixelSize}x${pixelSize})`);
	}

	const contents = generateContentsJson(icons);
	await writeFile(path.join(assetDir, "Contents.json"), JSON.stringify(contents, null, 2));
	console.log("  Contents.json");

	return assetDir;
}
