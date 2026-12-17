# Configuration merge strategy

Brek uses a simple and intuitive merge strategy, with the goal of making it easy to understand what is being overridden and where. You can specify configuration overrides for different environments, deployments, and users.

Configurations are merged in this order, with the later ones overriding the earlier ones:
 
1. default.json
2. environment file
3. deployment file
4. user file
5. [CLI/env overrides](./cli-env-overrides.md)

Which of these sources to choose depends on the presence of certain `process.env` configuration variables:

| **process.env**              | **conf file**                          |
| ---------------------------- | ---------------------------------------|
| `ENVIRONMENT`, `NODE_ENV`    | `/config/environments/[ENVIRONMENT].json`|
| `DEPLOYMENT`                 | `/config/deployments/[DEPLOYMENT].json`  |
| `USER`                       | `/config/users/[USER].json`              |

A few notes:

- `ENVIRONMENT` takes precedence over `NODE_ENV` if both are set. This is useful for local development, or to not be tied to the `NODE_ENV` convention (ie, if you have a package that uses `NODE_ENV` for something else).
- `USER` is usually provided by default by UNIX environments (try `console.log(process.env.USER)`)
- Arrays and loaders are simply replaced, not merged.

You specify these by setting the appropriate `process.env` variables. For example, to use the `production` environment, set `NODE_ENV=production` or `ENVIRONMENT=production`.
