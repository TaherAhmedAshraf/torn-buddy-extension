<script lang="ts">
	import { refreshTornBuddyConnection } from "@common/utilities/connections/torn-buddy";
	import { api, loadDatabase } from "@common/utilities/storage/database";
	import { onMount } from "svelte";
	import Router, { replace, router } from "svelte-spa-router";
	import Calculator from "./components/calculator/Calculator.svelte";
	import Dashboard from "./components/dashboard/Dashboard.svelte";
	import GlobalLayout from "./components/GlobalLayout.svelte";
	import Initialize from "./components/initialize/Initialize.svelte";
	import Market from "./components/market/Market.svelte";
	import Notifications from "./components/notifications/Notifications.svelte";
	import PopupRedirect from "./components/PopupRedirect.svelte";
	import Stocks from "./components/stocks/Stocks.svelte";
	import { apiStore, initializeDatabaseStore, settingsStore } from "./stores/database-store.svelte";
	import { getStartupPath } from "./tabs";

	const routes = {
		"/initialize": Initialize,
		"/dashboard": Dashboard,
		"/market": Market,
		"/calculator": Calculator,
		"/stocks": Stocks,
		"/notifications": Notifications,
		"*": PopupRedirect,
	};

	let initialized = $state(false);
	const startupPath = $derived.by(() => {
		if (!$settingsStore || !$apiStore) return null;

		return getStartupPath($settingsStore, !!$apiStore?.torn?.key && !!$apiStore?.tornbuddy?.key);
	});

	$effect(() => {
		if (!startupPath || initialized) return;

		const currentLocation = router.location;
		if (currentLocation !== startupPath) {
			void replace(startupPath);
		}
		initialized = true;
	});

	onMount(() => {
		initializeDatabaseStore();
		// If Torn rejects the key, the user may have changed it on Torn Buddy: fetch it again.
		void loadDatabase().then(() => {
			if (api.torn.error) void refreshTornBuddyConnection();
		});
	});
</script>

<GlobalLayout>
	{#if initialized}
		<Router {routes} />
	{:else}
		<div class="text-muted-foreground text-sm">Loading...</div>
	{/if}
</GlobalLayout>
