import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "ctool",
		compatibilityDate: "2026-12-26",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "none",
		},
		domains: [
			"ctool.cnife.site",
		],
	},
});
