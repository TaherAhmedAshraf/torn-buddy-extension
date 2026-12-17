import { fetchData } from "@common/utilities/connections/api-fetcher";
import type { PrometheusTravelResponse, TornIntelTravelResponse, YATATravelResponse } from "@common/utilities/connections/api.types";
import { executePriorityServices, PriorityService } from "@common/utilities/priority-services";
import { api, settings } from "@common/utilities/storage/database";
import { fetchTornBuddyTravel } from "@features/torn-buddy-restock/torn-buddy-data";

export type TravelStock = Record<
	string,
	{
		update: number;
		stocks: {
			id: number;
			name: string;
			quantity: number;
			cost: number;
		}[];
	}
>;

export interface TravelData {
	stocks: TravelStock | null;
}

interface TravelDataFetchResult {
	stocks: TravelStock;
	timestamp: number;
}

export async function fetchTravelData(): Promise<TravelData> {
	const services: PriorityService<TravelDataFetchResult>[] = [
		new TornBuddyTravelDataFetcher(),
		new PrometheusTravelDataFetcher(),
		new TornIntelTravelDataFetcher(),
		new YATATravelDataFetcher(),
	];

	const outcome = await executePriorityServices(services);

	return {
		stocks: outcome.result?.stocks ?? null,
	};
}

class TornBuddyTravelDataFetcher extends PriorityService<TravelDataFetchResult> {
	readonly name = "Torn Buddy";

	enabled(): boolean {
		return settings.external.tornbuddy && !!api.tornbuddy.key && settings.servicePreferences.travelData.tornbuddy.enabled;
	}

	priority(): number {
		return settings.servicePreferences.travelData.tornbuddy.priority;
	}

	async execute(): Promise<TravelDataFetchResult> {
		try {
			const result = await fetchTornBuddyTravel();
			const stocks: TravelStock = {};
			for (const destination of result.destinations) {
				stocks[destination.dest] = {
					update: Math.max(0, ...destination.items.map((item) => item.seenAt ?? 0)),
					stocks: destination.items.map((item) => ({ id: item.id, name: item.name, quantity: item.qty, cost: item.cost })),
				};
			}
			return { stocks, timestamp: result.generatedAt };
		} catch (error: any) {
			throw { service: "Torn Buddy", message: `Unknown - ${JSON.stringify(error)}` };
		}
	}
}

class PrometheusTravelDataFetcher extends PriorityService<TravelDataFetchResult> {
	readonly name = "Prometheus";

	enabled(): boolean {
		return settings.external.prometheus && settings.servicePreferences.travelData.prometheus.enabled;
	}

	priority(): number {
		return settings.servicePreferences.travelData.prometheus.priority;
	}

	async execute(): Promise<TravelDataFetchResult> {
		let result: PrometheusTravelResponse;

		try {
			result = await fetchData<PrometheusTravelResponse>("prometheus", { section: "travel" });
		} catch (error: any) {
			throw { service: "Prometheus", message: `Unknown - ${JSON.stringify(error)}` };
		}

		return result;
	}
}

class TornIntelTravelDataFetcher extends PriorityService<TravelDataFetchResult> {
	readonly name = "Torn Intel";

	enabled(): boolean {
		return settings.external.tornintel && settings.servicePreferences.travelData.tornintel.enabled;
	}

	priority(): number {
		return settings.servicePreferences.travelData.tornintel.priority;
	}

	async execute(): Promise<TravelDataFetchResult> {
		let result: TornIntelTravelResponse;

		try {
			result = await fetchData<TornIntelTravelResponse>("tornintel", { section: "foreign-stock/travel-table" });
		} catch (error: any) {
			throw { service: "Torn Intel", message: `Unknown - ${JSON.stringify(error)}` };
		}

		return result;
	}
}

class YATATravelDataFetcher extends PriorityService<TravelDataFetchResult> {
	readonly name = "YATA";

	enabled(): boolean {
		return settings.external.yata && settings.servicePreferences.travelData.yata.enabled;
	}

	priority(): number {
		return settings.servicePreferences.travelData.yata.priority;
	}

	async execute(): Promise<TravelDataFetchResult> {
		let result: YATATravelResponse;

		try {
			result = await fetchData<YATATravelResponse>("yata", { section: "travel/export/" });
		} catch (error: any) {
			throw { service: "YATA", message: `Unknown - ${JSON.stringify(error)}` };
		}

		if (!("stocks" in result))
			throw {
				service: "YATA",
				message: `Unexpected response from YATA: ${JSON.stringify(result)}`,
			};

		return result;
	}
}
