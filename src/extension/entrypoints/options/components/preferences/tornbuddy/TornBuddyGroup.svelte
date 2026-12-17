<script lang="ts">
	import ApiKeyCard from "../internal/ApiKeyCard.svelte";
	import InternalSection from "../internal/InternalSection.svelte";
	import PreferenceSectionCard from "../PreferenceSectionCard.svelte";
	import PreferenceSettingGroup from "../PreferenceSettingGroup.svelte";
	import SectionNotFound from "../SectionNotFound.svelte";
	import StorageSelect from "../StorageSelect.svelte";
	import StorageSwitch from "../StorageSwitch.svelte";
	import AccentPicker from "./AccentPicker.svelte";

	let { sectionId }: { sectionId?: string } = $props();
</script>

<div class="space-y-2">
	{#if sectionId === "account"}
		<ApiKeyCard />
		<PreferenceSectionCard title="What your account adds">
			<ul class="text-muted-foreground list-disc space-y-1 px-5 pb-1 text-sm">
				<li>Restock forecasts in foreign shops, from Torn Buddy's restock model.</li>
				<li>Torn Buddy's stock in the travel table, ahead of other providers.</li>
				<li>Your Torn access, so there is no Torn API key to manage here.</li>
			</ul>
		</PreferenceSectionCard>
	{:else if sectionId === "appearance"}
		<AccentPicker />
		<InternalSection />
		<PreferenceSectionCard title="Boxes on Torn's pages">
			<StorageSelect
				items={[
					{ value: "default", label: "Solid: white text on your colour" },
					{ value: "alternative", label: "Dark: your colour on black" },
				]}
				path="settings.themes.containers"
				label="Style"
			/>
		</PreferenceSectionCard>
	{:else if sectionId === "travel"}
		<PreferenceSectionCard title="Travel and stock">
			<PreferenceSettingGroup>
				<StorageSwitch
					path="settings.pages.travel.tornBuddyRestock"
					label="Show when each item next restocks in foreign shops"
					externalServices={["tornbuddy"]}
				/>
				<StorageSwitch
					path="settings.pages.travel.tornBuddyShare"
					label="Share the shops I open with Torn Buddy"
					description="Item numbers, prices and stock that Torn already showed you; nothing about you. It sharpens everyone's forecasts."
					externalServices={["tornbuddy"]}
				/>
				<StorageSwitch path="settings.pages.travel.table" label="Show a table of all countries with their items and stock" />
				<StorageSwitch path="settings.pages.travel.travelProfits" label="Show the profit of each item in foreign shops" />
			</PreferenceSettingGroup>
		</PreferenceSectionCard>
	{:else}
		<SectionNotFound />
	{/if}
</div>
