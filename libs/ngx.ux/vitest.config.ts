import { defineConfig } from "vitest/config";

import angular from "@analogjs/vite-plugin-angular";
import { fileURLToPath } from "node:url";

export default defineConfig({
	plugins: [angular({ tsconfig: fileURLToPath(new URL("./tsconfig.spec.json", import.meta.url)) })],
	resolve: { tsconfigPaths: true },
	test: {
		name: "@ssv/ngx.ux",
		globals: true,
		environment: "jsdom",
		setupFiles: ["src/test-setup.ts"],
		include: ["src/**/*.{test,spec}.ts"],
		reporters: ["default"],
	},
});
