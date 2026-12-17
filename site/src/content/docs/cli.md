# CLI Reference

You can call the binary `brek` to perform various operations. You can use `npx brek` or in your `package.json` scripts.

### `brek load-config`

Preloads the configuration. Loads the configuration files from disk, merges them, resolves any loaders, and writes the final configuration to `config.json`.

---

### `brek write-types`

Writes the types to `config/Config.d.ts` unless otherwise specified. This must be called whenever `default.json` is changed.
