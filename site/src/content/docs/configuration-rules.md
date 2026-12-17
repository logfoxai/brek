# Configuration rules

- `default.json` is required, everything else is optional. Recommended practice is that `default.json` contains all of your "local development" settings.

- All configuration files must be a subset of `default.json`. Think of them simply as overrides to the default. In Typescript terms, configuration files must be of type `Partial<Config>`.

- A property's type should not change simply because of a different environment, user, or deployment. This is basically saying the same as above.

- [Loaders](./loaders.md) always must return a string. If you need to return a different type, you can use `JSON.parse()` or similar.

- Arrays should be homogenous (not of mixed types).
