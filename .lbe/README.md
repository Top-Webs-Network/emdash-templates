# Official EmDash demos

Weekly sync copies the four Cloudflare template directories from upstream main, reapplies existing deployment bindings, and publishes only changed source. Cloudflare Workers Builds deploys the affected demos. Resource IDs are not credentials; never commit API tokens. Existing D1, R2 and session KV resources are retained. Do not reseed deployed databases.
