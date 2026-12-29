import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
	site: "https://abdurafeyf.vercel.app/",
	base: "/",
	// Keep the spaces between inline links (Astro 7 strips them by default).
	compressHTML: true,
	integrations: [sitemap()],
	markdown: {
		shikiConfig: {
			theme: "material-theme-darker",
			langs: [],
		},
	},
});
