import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "lbe-emdash-demo-starter-9aa4e0",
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
				name: "lbe-d1-emdash-demo-starter-9aa4e0",
				id: "7cd08a83-5f7f-4b21-a9c4-a47877d5c4f7",
			}),
			SESSION: bindings.kv({
				id: "edc95ce40d3f4dd890e227ed0dc4aba9",
			}),
			MEDIA: bindings.r2({
				name: "lbe-r2-emdash-demo-starter-9aa4e0",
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
				worker: "lbe-emdash-demo-starter-9aa4e0",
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
