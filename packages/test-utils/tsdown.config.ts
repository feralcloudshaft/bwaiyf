// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig, mergeConfig } from "tsdown/config";
import { baseConfig } from "../../tsdown.config.base.ts";

export default defineConfig(
	mergeConfig(baseConfig, {
		entry: ["src/index.ts"],
		platform: "neutral",
	}),
);
