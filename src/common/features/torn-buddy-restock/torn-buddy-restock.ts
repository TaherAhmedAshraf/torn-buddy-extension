import { markTravelTableColumns } from "@common/pages/travel-abroad-page";
import { elementBuilder } from "@common/utilities/dom/dom";
import { findAllElements, findElement } from "@common/utilities/dom/find-elements";
import { requireElement } from "@common/utilities/dom/requires";
import { addCustomListener, EVENT_CHANNELS } from "@common/utilities/events";
import { convertToNumber } from "@common/utilities/formatting";
import { logger } from "@common/utilities/logging/logger";
import { api, settings } from "@common/utilities/storage/database";
import { getPageStatus, isAbroad } from "@common/utilities/torn";
import { Feature } from "@features/feature";
import { fetchTornBuddyTravel, formatCountdown } from "./torn-buddy-data";
import type { TornBuddyItem } from "./torn-buddy-data";
import styles from "./torn-buddy-restock.module.css";

let country: string | null = null;

function initialiseListeners() {
	addCustomListener(EVENT_CHANNELS.TRAVEL_ABROAD__SHOP_LOAD, (data) => {
		country = data.country.trim().slice(0, 3).toLowerCase();
		void showRestockTimes();
	});
	addCustomListener(EVENT_CHANNELS.TRAVEL_ABROAD__SHOP_REFRESH, () => void showRestockTimes());
	addCustomListener(EVENT_CHANNELS.TRAVEL_ABROAD__ITEM_BOUGHT, () => void showRestockTimes());
}

function rowItemId(row: Element): number | null {
	const image = findElement<HTMLImageElement>("[data-tt-content-type='item'] img", row, true);
	return image ? convertToNumber(image.srcset.split(" ")[0]) || null : null;
}

function refillText(item: TornBuddyItem): string | null {
	if (!item.nextRefill) return null;
	const left = item.nextRefill - Date.now() / 1000;
	const when = left <= 60 ? "restock due" : `restock in ${formatCountdown(left)}`;
	return item.qty > 0 ? `${item.qty.toLocaleString()} left · ${when}` : `Sold out · ${when}`;
}

async function showRestockTimes() {
	if (!settings.pages.travel.tornBuddyRestock || !settings.external.tornbuddy) return;
	await requireElement("[class*='stockTableWrapper___'] > li");
	await markTravelTableColumns();

	let travel;
	try {
		travel = await fetchTornBuddyTravel();
	} catch (error) {
		logger.warn("Could not load Torn Buddy restock times.", error);
		return;
	}

	const rows = findAllElements("[class*='stockTableWrapper___'] > li");
	const ids = rows.map(rowItemId).filter((id): id is number => id !== null);
	// The shop's country from Torn's data; else the country that stocks most of these items.
	const shelf =
		travel.destinations.find((destination) => destination.dest === country) ??
		travel.destinations
			.map((destination) => ({ destination, hits: destination.items.filter((item) => ids.includes(item.id)).length }))
			.sort((a, b) => b.hits - a.hits)[0]?.destination;
	if (!shelf) return;

	const byId = new Map(shelf.items.map((item) => [item.id, item]));
	for (const row of rows) {
		const id = rowItemId(row);
		const item = id === null ? undefined : byId.get(id);
		const nameCell = findElement("[data-tt-content-type='name']", row, true);
		if (!nameCell) continue;

		const text = item ? refillText(item) : null;
		let line = findElement(`.${styles.refill}`, nameCell, true);
		if (!text) {
			line?.remove();
			continue;
		}
		if (!line) {
			line = elementBuilder({ type: "span", class: styles.refill, attributes: { title: "Forecast by Torn Buddy" } });
			nameCell.appendChild(line);
		}
		if (line.textContent !== text) line.textContent = text;
	}
}

let timer: ReturnType<typeof setInterval> | null = null;

export default class TornBuddyRestockFeature extends Feature {
	constructor() {
		super("Torn Buddy Restock", "travel");
	}

	override precondition() {
		return getPageStatus().access && isAbroad();
	}

	override isEnabled(): boolean {
		return settings.pages.travel.tornBuddyRestock;
	}

	override initialise() {
		initialiseListeners();
	}

	override async execute() {
		await showRestockTimes();
		// Keep the countdowns current; the data itself is refreshed at most once a minute.
		timer ??= setInterval(() => void showRestockTimes(), 30 * 1000);
	}

	override storageKeys(): string[] {
		return ["settings.pages.travel.tornBuddyRestock", "settings.external.tornbuddy", "api.tornbuddy.key"];
	}

	override requirements() {
		if (!settings.external.tornbuddy) return "Torn Buddy is not enabled.";
		if (!api.tornbuddy.key) return "Not connected to Torn Buddy.";

		return true;
	}
}
