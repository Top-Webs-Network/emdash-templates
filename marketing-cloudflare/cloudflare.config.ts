import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "lbe-emdash-demo-marketing-e6b2d6",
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
				name: "lbe-d1-emdash-demo-marketing-e6b2d6",
				id: "0d32456e-2d11-42ec-aade-2acb7b7ae833",
			}),
			SESSION: bindings.kv({
				id: "66c0453d8ab24777ac9238c30a25e36e",
			}),
			MEDIA: bindings.r2({
				name: "lbe-r2-emdash-demo-marketing-e6b2d6",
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
				worker: "lbe-emdash-demo-marketing-e6b2d6",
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
