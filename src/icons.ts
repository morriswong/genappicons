export interface IconEntry {
	size: number;
	scale: number;
	filename: string;
	idiom: string;
}

// Xcode 15+ single-size icon set (recommended)
export const modernIcons: IconEntry[] = [
	{ size: 1024, scale: 1, filename: "appicon-1024.png", idiom: "universal" },
];

// Full legacy icon set for backward compatibility
export const legacyIcons: IconEntry[] = [
	{ size: 20, scale: 2, filename: "icon-20@2x.png", idiom: "iphone" },
	{ size: 20, scale: 3, filename: "icon-20@3x.png", idiom: "iphone" },
	{ size: 29, scale: 2, filename: "icon-29@2x.png", idiom: "iphone" },
	{ size: 29, scale: 3, filename: "icon-29@3x.png", idiom: "iphone" },
	{ size: 40, scale: 2, filename: "icon-40@2x.png", idiom: "iphone" },
	{ size: 40, scale: 3, filename: "icon-40@3x.png", idiom: "iphone" },
	{ size: 60, scale: 2, filename: "icon-60@2x.png", idiom: "iphone" },
	{ size: 60, scale: 3, filename: "icon-60@3x.png", idiom: "iphone" },
	{ size: 20, scale: 1, filename: "icon-20-ipad.png", idiom: "ipad" },
	{ size: 20, scale: 2, filename: "icon-20@2x-ipad.png", idiom: "ipad" },
	{ size: 29, scale: 1, filename: "icon-29-ipad.png", idiom: "ipad" },
	{ size: 29, scale: 2, filename: "icon-29@2x-ipad.png", idiom: "ipad" },
	{ size: 40, scale: 1, filename: "icon-40-ipad.png", idiom: "ipad" },
	{ size: 40, scale: 2, filename: "icon-40@2x-ipad.png", idiom: "ipad" },
	{ size: 76, scale: 1, filename: "icon-76.png", idiom: "ipad" },
	{ size: 76, scale: 2, filename: "icon-76@2x.png", idiom: "ipad" },
	{ size: 83.5, scale: 2, filename: "icon-83.5@2x.png", idiom: "ipad" },
	{ size: 1024, scale: 1, filename: "icon-1024.png", idiom: "ios-marketing" },
];

export function generateContentsJson(icons: IconEntry[]): object {
	return {
		images: icons.map((icon) => ({
			filename: icon.filename,
			idiom: icon.idiom,
			scale: `${icon.scale}x`,
			size: `${icon.size}x${icon.size}`,
		})),
		info: {
			author: "genappicons",
			version: 1,
		},
	};
}
