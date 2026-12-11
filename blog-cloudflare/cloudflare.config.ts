import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "lbe-emdash-demo-blog-3d97b1",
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
				name: "lbe-d1-emdash-demo-blog-3d97b1",
				id: "5354ac59-4bb6-4ff8-a072-c3a546d140b2",
			}),
			SESSION: bindings.kv({
				id: "c6a4650a0123471f8e885b7db7164249",
			}),
			MEDIA: bindings.r2({
				name: "lbe-r2-emdash-demo-blog-3d97b1",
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
				worker: "lbe-emdash-demo-blog-3d97b1",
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
