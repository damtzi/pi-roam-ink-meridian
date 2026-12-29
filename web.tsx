// The page side is its stylesheets: they apply while Themes (a plugin of its own) shows this theme, and always without
// Themes, which this tells of itself.

import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { messages } from "./messages.ts";
import { inkMeridianPlugin } from "./plugin.ts";
import { Themes } from "./themes.ts";
import "./ink-meridian.css";
import "./look.css";
import "./scrollbar.css";
import "./paper-mono.css";

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
	self.contribute(Themes, [
		{
			id: inkMeridianPlugin.name,
			title: messages.message("title"),
			line: messages.message("line"),
			dark: { frame: "#182031", page: "#0d121c", fill: "#1c2537", text: "#ccd6ea", accent: "#4c70c0" },
		},
	]);
});
