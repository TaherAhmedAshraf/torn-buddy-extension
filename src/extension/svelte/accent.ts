import { normalizeAccent, readableOn, shade } from "@common/utilities/torn-buddy-theme";

/** Applies the Torn Buddy accent to the extension's own pages (popup, settings): Tailwind's primary colours follow it. */
export function applyAccent(value: unknown) {
	const accent = normalizeAccent(value);
	const style = document.documentElement.style;
	const foreground = readableOn(accent);

	style.setProperty("--primary", accent);
	style.setProperty("--primary-foreground", foreground);
	style.setProperty("--sidebar-primary", accent);
	style.setProperty("--sidebar-primary-foreground", foreground);
	style.setProperty("--ring", shade(accent, 0.25));
	style.setProperty("--tb-accent", accent);
	style.setProperty("--tb-accent-soft", `${accent}1f`);
}
