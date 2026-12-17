<script lang="ts">
	import { PLANE_PATH, PLANE_TRANSFORM } from "@common/utilities/torn-buddy-theme";

	/** Torn Buddy's airplane mark, drawn in the current accent colour. */
	let { class: className = "size-6" }: { class?: string } = $props();
</script>

<svg viewBox="0 0 128 128" class={className} aria-hidden="true">
	<rect x="4" y="4" width="120" height="120" rx="30" fill="var(--primary)" />
	<circle cx="64" cy="64" r="44" fill="none" stroke="var(--primary-foreground)" stroke-opacity="0.25" stroke-width="5" />
	<path d={PLANE_PATH} transform={PLANE_TRANSFORM} fill="var(--primary-foreground)" />
</svg>
