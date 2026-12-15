import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "lbe-emdash-demo-portfolio-81a550",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/worker.ts",
		workersDev: false,
		previewUrls: false,
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "lbe-d1-emdash-demo-portfolio-81a550",
				id: "9b7992da-da10-4364-9b28-a1301fba2c63",
			}),
			SESSION: bindings.kv({
				id: "fdd3d9b2591f435584b26910f948c4f9",
			}),
			MEDIA: bindings.r2({
				name: "lbe-r2-emdash-demo-portfolio-81a550",
			}),
			EMAIL: bindings.sendEmail({
				allowedSenderAddresses: [
					"login@localbusinessedge.com",
				],
			}),
			EMDASH_ROOMS: bindings.durableObject({
				/**
				 * cf migrate: `EMDASH_ROOMS` binds to `EmDashRoom`, which this Worker exports. Use `exports.EmDashRoom` from `cloudflare:workers` (or `ctx.exports.EmDashRoom`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `EMDASH_ROOMS` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "lbe-emdash-demo-portfolio-81a550",
				exportName: "EmDashRoom",
			}),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
