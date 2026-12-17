import { fetchData } from "@common/utilities/connections/api-fetcher";
import { TO_MILLIS } from "@common/utilities/utilities";

export interface TornBuddyItem {
	id: number;
	name: string;
	qty: number;
	/** Unix seconds of the reading, or null. */
	seenAt: number | null;
	cost: number;
	marketPrice: number | null;
	profit: number | null;
	/** Unix seconds of the next expected refill, or null when unknown. */
	nextRefill: number | null;
	source: string;
	samples: number;
}

export interface TornBuddyTravel {
	generatedAt: number;
	user: string;
	destinations: { dest: string; name: string; flightMin: number; items: TornBuddyItem[] }[];
}

const CACHE_TIME = TO_MILLIS.SECONDS * 60;
let cached: { at: number; data: Promise<TornBuddyTravel> } | null = null;

/** Torn Buddy's stock and restock forecasts, shared for a minute by everything on the page (the server allows 6 calls a minute). */
export function fetchTornBuddyTravel(): Promise<TornBuddyTravel> {
	if (cached && Date.now() - cached.at < CACHE_TIME) return cached.data;

	const data = fetchData<TornBuddyTravel>("tornbuddy", { section: "api/ext/travel" });
	cached = { at: Date.now(), data };
	data.catch(() => {
		if (cached?.data === data) cached = null;
	});
	return data;
}

/** "3h 05m", "12m" or "now". */
export function formatCountdown(seconds: number): string {
	if (seconds <= 60) return "now";
	const minutes = Math.round(seconds / 60);
	const hours = Math.floor(minutes / 60);
	return hours ? `${hours}h ${String(minutes % 60).padStart(2, "0")}m` : `${minutes}m`;
}
