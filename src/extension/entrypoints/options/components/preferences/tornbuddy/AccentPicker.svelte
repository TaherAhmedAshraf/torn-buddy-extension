<script lang="ts">
	import { ttStorage } from "@common/utilities/context";
	import { ACCENT_PRESETS, normalizeAccent } from "@common/utilities/torn-buddy-theme";
	import BrandMark from "@svelte/components/BrandMark.svelte";
	import { settingsStore } from "../../../stores/database-store.svelte";
	import PreferenceSectionCard from "../PreferenceSectionCard.svelte";

	const current = $derived(normalizeAccent($settingsStore?.themes?.accent));

	async function choose(color: string) {
		await ttStorage.change({ settings: { themes: { accent: normalizeAccent(color) } } });
	}
</script>

<PreferenceSectionCard title="Colour" description="Used by the popup, this page, the boxes added to Torn's pages and the toolbar icon.">
	<div class="flex flex-wrap items-center gap-3 px-1 pb-1">
		<BrandMark class="size-12" />

		<div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Accent colour">
			{#each ACCENT_PRESETS as preset (preset.color)}
				<button
					type="button"
					role="radio"
					aria-checked={current === preset.color}
					aria-label={preset.name}
					title={preset.name}
					class="ring-offset-background size-8 rounded-full transition-transform hover:scale-110"
					class:ring-2={current === preset.color}
					class:ring-offset-2={current === preset.color}
					style:background-color={preset.color}
					style:--tw-ring-color={preset.color}
					onclick={() => void choose(preset.color)}
				></button>
			{/each}
		</div>

		<label class="border-border flex cursor-pointer items-center gap-2 rounded-md border px-2 py-1 text-sm">
			<input
				type="color"
				value={current}
				class="size-6 cursor-pointer border-0 bg-transparent p-0"
				oninput={(event) => void choose(event.currentTarget.value)}
			/>
			<span>Custom</span>
			<code class="text-muted-foreground text-xs">{current}</code>
		</label>
	</div>
</PreferenceSectionCard>
