import { fetchData } from "@common/utilities/connections/api-fetcher";
import { changeAPIKey } from "@common/utilities/connections/torn-api/api-key";
import { ttStorage } from "@common/utilities/context";
import { api } from "@common/utilities/storage/database";

export const TORN_BUDDY_KEY_PATTERN = /^tbx_[\w-]{20,}$/;

interface ConnectResponse {
	id: number;
	name: string;
	tornKey: string;
}

/**
 * Signs the extension in with a Torn Buddy API key: Torn Buddy answers with the account and the Torn API key the user
 * gave it, which the extension then uses for Torn's API like any other key. Throws a message fit to show.
 */
export async function connectTornBuddy(key: string): Promise<ConnectResponse> {
	key = key.trim();
	if (!TORN_BUDDY_KEY_PATTERN.test(key)) throw "That is not a Torn Buddy API key. It starts with tbx_.";

	let account: ConnectResponse;
	try {
		account = await fetchData<ConnectResponse>("tornbuddy", { section: "api/ext/connect", method: "POST", body: {}, key, silent: true });
	} catch (error) {
		throw describeError(error);
	}

	await ttStorage.change({ api: { tornbuddy: { key, name: account.name } }, settings: { external: { tornbuddy: true } } });
	if (account.tornKey !== api.torn.key) await changeAPIKey(account.tornKey);
	return account;
}

/** Picks up a Torn key changed on Torn Buddy since the last connect. Quiet: failures leave things as they are. */
export async function refreshTornBuddyConnection(): Promise<void> {
	if (!api.tornbuddy.key) return;
	await connectTornBuddy(api.tornbuddy.key).catch(() => {});
}

export async function disconnectTornBuddy(): Promise<void> {
	await ttStorage.change({ api: { tornbuddy: { key: null, name: null }, torn: { key: null } } });
}

function describeError(error: unknown): string {
	const detail = (error as { error?: unknown })?.error ?? error;
	const text = typeof detail === "string" ? detail : JSON.stringify(detail);
	if (/401|revoked|Unknown/i.test(text)) return "Torn Buddy does not know this key. Create a new one on Torn Buddy's extension page.";
	if (/409|no longer works/i.test(text)) return "Your Torn API key on Torn Buddy no longer works. Sign in to Torn Buddy again with a new key.";
	if (text.includes("429")) return "Too many tries. Wait a minute and try again.";
	return "Could not reach Torn Buddy. Check your connection and try again.";
}
