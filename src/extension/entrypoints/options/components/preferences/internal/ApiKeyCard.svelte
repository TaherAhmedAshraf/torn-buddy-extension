<script lang="ts">
	import { FETCH_PLATFORMS } from "@common/utilities/connections/api-fetcher";
	import { connectTornBuddy, disconnectTornBuddy } from "@common/utilities/connections/torn-buddy";
	import { Button } from "@svelte/components/ui/button";
	import * as Field from "@svelte/components/ui/field";
	import { Input } from "@svelte/components/ui/input";
	import { toast } from "svelte-sonner";
	import { apiStore } from "../../../stores/database-store.svelte";
	import PreferenceSectionCard from "../PreferenceSectionCard.svelte";

	let key = $state("");
	let working = $state(false);

	async function connect() {
		if (working) return;
		working = true;
		try {
			const account = await connectTornBuddy(key);
			key = "";
			toast.success(`Connected as ${account.name}.`);
		} catch (error) {
			toast.error(typeof error === "string" ? error : "Could not connect to Torn Buddy.");
		} finally {
			working = false;
		}
	}

	async function disconnect() {
		await disconnectTornBuddy();
		toast.success("Disconnected. Torn Buddy's features stop until you connect again.");
	}
</script>

<PreferenceSectionCard>
	<Field.Field orientation="responsive" class="border-border bg-background/60 rounded-md border p-2">
		<Field.Content>
			<Field.Label for="tb-key">Torn Buddy API key</Field.Label>
			<Field.Description class="text-xs">
				{#if $apiStore.tornbuddy.key}
					Connected{$apiStore.tornbuddy.name ? ` as ${$apiStore.tornbuddy.name}` : ""}. Your Torn access comes from Torn Buddy.
				{:else}
					Not connected. Create a key on <a
						class="text-primary hover:underline"
						href={`${FETCH_PLATFORMS.tornbuddy}extension`}
						target="_blank"
						rel="noreferrer"
					>
						Torn Buddy's extension page
					</a>.
				{/if}
			</Field.Description>
		</Field.Content>

		<div class="flex gap-1">
			<Input id="tb-key" type="password" placeholder="tbx_…" bind:value={key} disabled={working} />
			<Button type="button" variant="outline" disabled={working || !key.trim()} onclick={() => void connect()}>
				{$apiStore.tornbuddy.key ? "Change" : "Connect"}
			</Button>
			{#if $apiStore.tornbuddy.key}
				<Button type="button" variant="ghost" onclick={() => void disconnect()}>Disconnect</Button>
			{/if}
		</div>
	</Field.Field>

	<div class="border-border bg-background/60 mt-1 rounded-md border p-2 text-sm">
		<h3 class="font-bold">About API use</h3>
		<div class="text-muted-foreground mt-1 space-y-1">
			<p>Torn allows 100 API requests a minute per player, shared by every tool you use. The extension keeps well under that on its own.</p>
			<p>Your Torn Buddy key unlocks the Torn key you gave Torn Buddy, so keep it as private. Signing out everywhere on Torn Buddy revokes it.</p>
		</div>
	</div>
</PreferenceSectionCard>
