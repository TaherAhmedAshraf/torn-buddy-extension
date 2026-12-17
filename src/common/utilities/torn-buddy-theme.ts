/** Torn Buddy's look: the accent colour the user picks, and the airplane mark drawn in it. */

export const DEFAULT_ACCENT = "#16a34a";

export const ACCENT_PRESETS = [
	{ name: "Green", color: "#16a34a" },
	{ name: "Sky", color: "#1f6feb" },
	{ name: "Violet", color: "#7c3aed" },
	{ name: "Rose", color: "#e11d48" },
	{ name: "Amber", color: "#d97706" },
	{ name: "Teal", color: "#0d9488" },
	{ name: "Slate", color: "#475569" },
] as const;

/** A top-down airplane, nose up, in a 128 box; drawn rotated 45° so it flies up and to the right. */
export const PLANE_PATH =
	"M64 14C68 14 70.5 20 70.5 27L70.5 50L110 71L110 80L70.5 69L70.5 93L84 101L84 108L64 102.5L44 108L44 101L57.5 93L57.5 69L18 80L18 71L57.5 50L57.5 27C57.5 20 60 14 64 14Z";
export const PLANE_TRANSFORM = "rotate(45 64 64)";

export function normalizeAccent(value: unknown): string {
	return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : DEFAULT_ACCENT;
}

function channels(hex: string): [number, number, number] {
	const value = parseInt(normalizeAccent(hex).slice(1), 16);
	return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** The colour mixed toward black (negative amount) or white (positive), amount from -1 to 1. */
export function shade(hex: string, amount: number): string {
	const target = amount < 0 ? 0 : 255;
	const mix = Math.abs(amount);
	return `#${channels(hex)
		.map((channel) => Math.round(channel + (target - channel) * mix))
		.map((channel) => channel.toString(16).padStart(2, "0"))
		.join("")}`;
}

/** Text colour that reads on the accent: white on dark accents, near-black on light ones. */
export function readableOn(hex: string): string {
	const [r, g, b] = channels(hex).map((channel) => {
		const c = channel / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
	return luminance > 0.4 ? "#111827" : "#ffffff";
}

/** The icon as an SVG document, in the given accent. */
export function iconSvg(accent: string): string {
	const color = normalizeAccent(accent);
	return `<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="120" height="120" rx="30" fill="${color}"/><circle cx="64" cy="64" r="44" fill="none" stroke="${readableOn(color)}" stroke-opacity="0.25" stroke-width="5"/><path d="${PLANE_PATH}" transform="${PLANE_TRANSFORM}" fill="${readableOn(color)}"/></svg>`;
}
