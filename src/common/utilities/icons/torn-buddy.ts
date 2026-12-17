import { PLANE_PATH, PLANE_TRANSFORM } from "@common/utilities/torn-buddy-theme";

/** Torn Buddy's airplane mark for Torn's pages, in the accent colour (set as --tb-accent by the page theme). */
export function tornBuddy() {
	const svgNS = "http://www.w3.org/2000/svg";

	const svg = document.createElementNS(svgNS, "svg");
	svg.setAttributeNS(null, "viewBox", "0 0 128 128");
	svg.setAttributeNS(null, "class", "tt-svg tb-svg");

	const shapes: [string, Record<string, string>][] = [
		["rect", { x: "4", y: "4", width: "120", height: "120", rx: "30", fill: "var(--tb-accent, #16a34a)" }],
		["circle", { cx: "64", cy: "64", r: "44", fill: "none", stroke: "#ffffff", "stroke-opacity": "0.25", "stroke-width": "5" }],
		["path", { d: PLANE_PATH, transform: PLANE_TRANSFORM, fill: "#ffffff" }],
	];
	for (const [tag, attributes] of shapes) {
		const element = document.createElementNS(svgNS, tag);
		for (const [name, value] of Object.entries(attributes)) element.setAttributeNS(null, name, value);
		svg.appendChild(element);
	}

	return svg;
}
