// The registry of the Themes plugin (github.com/damtzi/pi-roam-themes, `contract.web.ts`), named as it names it. Without
// that plugin nobody reads what is contributed here.

import { type MessageData, plugin } from "@earendil-works/pi-roam/v1";

type Colors = Readonly<Record<"frame" | "page" | "fill" | "text" | "accent", string>>;

type ThemeEntry = {
	readonly id: string;
	readonly title: MessageData;
	readonly line?: MessageData;
	readonly light?: Colors;
	readonly dark?: Colors;
};

export const Themes = plugin("damitzi.themes").registry<readonly ThemeEntry[], readonly ThemeEntry[]>("themes", {
	version: 1,
});
