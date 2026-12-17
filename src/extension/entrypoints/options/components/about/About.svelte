<script lang="ts">
	import Contact from "./Contact.svelte";
	import CoreTeam from "./CoreTeam.svelte";
	import DataHealth from "./DataHealth.svelte";
	import MaintenanceButtons from "./MaintenanceButtons.svelte";
	import VersionDisplay from "./VersionDisplay.svelte";
</script>

<section class="space-y-4">
	<VersionDisplay />
	<DataHealth />
	<MaintenanceButtons />
	<div class="bg-card rounded-lg border p-4 text-sm">
		<h3 class="text-base font-bold">Based on TornTools</h3>
		<p class="text-muted-foreground mt-1">
			Torn Buddy's extension is a modified version of
			<a class="text-primary hover:underline" href="https://github.com/Mephiles/torntools_extension" target="_blank" rel="noreferrer">TornTools</a>
			by Mephiles and the TornTools team, used under the GNU General Public License v3. It adds Torn Buddy's restock forecasts, stock sharing and travel data.
			It is not made or supported by the TornTools team: please report problems to Torn Buddy, not to them.
		</p>
	</div>
	<Contact />
	<CoreTeam />
</section>
