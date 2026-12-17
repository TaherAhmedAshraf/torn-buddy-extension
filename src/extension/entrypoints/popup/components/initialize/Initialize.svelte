<script lang="ts">
	import { FETCH_PLATFORMS } from "@common/utilities/connections/api-fetcher";
	import { connectTornBuddy } from "@common/utilities/connections/torn-buddy";
	import { loadDatabase } from "@common/utilities/storage/database";
	import { sleep, TO_MILLIS } from "@common/utilities/utilities";
	import { Button } from "@svelte/components/ui/button";
	import { Card, CardContent, CardHeader, CardTitle } from "@svelte/components/ui/card";
	import { Input } from "@svelte/components/ui/input";
	import { replace } from "svelte-spa-router";
	import { browser } from "wxt/browser";
	import { settingsStore } from "../../stores/database-store.svelte";
	import { getStartupPath } from "../../tabs";

	let key = $state("");
	let error = $state("");
	let connecting = $state(false);

	async function connect() {
		error = "";
		connecting = true;
		try {
			await connectTornBuddy(key);
			while (!(await loadDatabase(true)).userdata.timestamp) {
				await sleep(TO_MILLIS.SECONDS);
			}
			await replace(getStartupPath($settingsStore, true));
		} catch (caughtError) {
			error = typeof caughtError === "string" ? caughtError : ((caughtError as Error)?.message ?? "Could not connect.");
		} finally {
			connecting = false;
		}
	}

	function openKeyPage() {
		void browser.tabs.create({ url: `${FETCH_PLATFORMS.tornbuddy}extension` });
	}

	function openImport() {
		window.open(browser.runtime.getURL("/options.html#/export"));
	}
</script>

<Card size="sm" class="rounded-lg">
	<CardHeader class="px-4">
		<CardTitle class="flex items-center gap-2 text-base">
			<img src="/icons/32.png" alt="" class="size-5" />
			Torn <span class="text-primary -ml-1.5">Buddy</span>
		</CardTitle>
	</CardHeader>
	<CardContent class="space-y-3 px-4">
		<p class="text-muted-foreground text-xs">Connect your Torn Buddy account. It is the only key you need: your Torn access comes from Torn Buddy.</p>
		<div class="space-y-1.5">
			<label for="tb-key" class="text-xs font-medium">Torn Buddy API key</label>
			<Input
				id="tb-key"
				bind:value={key}
				type="password"
				placeholder="tbx_…"
				autocomplete="off"
				onkeydown={(event) => event.key === "Enter" && void connect()}
			/>
		</div>

		{#if error}
			<div class="border-destructive/30 bg-destructive/10 text-destructive rounded-md border px-2 py-1.5 text-xs">{error}</div>
		{/if}

		<div class="flex gap-2">
			<Button size="sm" class="h-8 flex-1" onclick={connect} disabled={connecting || !key.trim()}>{connecting ? "Connecting…" : "Connect"}</Button>
			<Button size="sm" variant="secondary" class="h-8 flex-1" onclick={openKeyPage}>Get a key</Button>
		</div>

		<Button size="sm" variant="outline" class="h-8 w-full" onclick={openImport}>Import settings from TornTools</Button>
		<a
			class="text-muted-foreground hover:text-foreground block text-xs hover:underline"
			target="_blank"
			rel="noreferrer"
			href={browser.runtime.getURL("/tos.html")}
		>
			Terms of Service
		</a>
	</CardContent>
</Card>
