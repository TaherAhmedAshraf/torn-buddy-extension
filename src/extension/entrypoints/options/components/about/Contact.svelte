<script lang="ts">
	import { Kbd, KbdGroup } from "@svelte/components/ui/kbd";
	import { Separator } from "@svelte/components/ui/separator";
	import { browser } from "wxt/browser";
	import ContactLink from "./ContactLink.svelte";
</script>

<section class="border-border bg-card rounded-lg border px-3 py-2">
	<h2 class="text-lg font-bold">Contact</h2>

	<div class="mt-2 space-y-1">
		<p>
			This extension is licensed under the GNU General Public Licence; its source code is linked from
			<ContactLink href={`${__TB_SERVER__}extension`}>Torn Buddy's extension page</ContactLink>. The terms of service can be found
			<ContactLink href={browser.runtime.getURL("/tos.html")}>here</ContactLink>.
		</p>
		<p>Questions and bug reports go to Torn Buddy, through <ContactLink href={__TB_SERVER__}>its website</ContactLink>.</p>
		<Separator class="my-1" />
		<div>
			<p>Suggestions and bug reports are important to keep improving Torn Buddy. When reporting a bug, include:</p>
			<ul class="text-muted-foreground mt-1 list-disc pl-4">
				<li>Screenshots of the bug in action.</li>
				<li>
					Screenshots of the console output.
					<ul class="list-disc pl-4">
						<li>
							Console access via
							<KbdGroup>
								<Kbd>Ctrl + Shift + J</Kbd>
								<Kbd>F12</Kbd>
							</KbdGroup>
							, or right click -> inspect -> console.
						</li>
					</ul>
				</li>
			</ul>
		</div>
	</div>
</section>
