export interface PreferenceSection {
	id: string;
	title: string;
}

export interface PreferenceGroup {
	id: PreferenceGroupId;
	title: string;
	sections?: readonly PreferenceSection[];
}

export type PreferenceGroupId = "tornbuddy" | "internal" | "global" | "financial" | "qol" | "connections";

export const PREFERENCE_GROUPS = [
	{
		id: "tornbuddy",
		title: "Torn Buddy",
		sections: [
			{ id: "account", title: "Account" },
			{ id: "appearance", title: "Appearance" },
			{ id: "travel", title: "Travel & stock" },
		],
	},
	{
		id: "internal",
		title: "Extension",
		sections: [
			{ id: "popup", title: "Popup" },
			{ id: "notifications", title: "Notifications" },
			{ id: "api", title: "Torn API usage" },
		],
	},
	{
		id: "global",
		title: "Everywhere",
		sections: [
			{ id: "global", title: "Global" },
			{ id: "sidebar", title: "Sidebar" },
			{ id: "chat", title: "Chat" },
			{ id: "advanced", title: "Advanced" },
		],
	},
	{
		id: "financial",
		title: "Money & items",
		sections: [
			{ id: "money", title: "Money" },
			{ id: "markets", title: "Markets" },
			{ id: "items", title: "Items" },
		],
	},
	{
		id: "qol",
		title: "Page tools",
		sections: [
			{ id: "information", title: "Information" },
			{ id: "combat", title: "Combat" },
			{ id: "travel", title: "Travel" },
			{ id: "faction", title: "Faction" },
			{ id: "profile", title: "Profile" },
			{ id: "companies", title: "Companies" },
			{ id: "gym", title: "Gym" },
			{ id: "speed", title: "Speed" },
			{ id: "racing", title: "Racing" },
		],
	},
	{
		id: "connections",
		title: "Other services",
		sections: [{ id: "services", title: "Services" }],
	},
] as const satisfies readonly PreferenceGroup[];
export const DEFAULT_GROUP_ID: PreferenceGroupId = "tornbuddy";
