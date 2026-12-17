<div align="center">
  <picture>
    <source srcset="assets/brek-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
    <source srcset="assets/brek-lockup-light.svg" media="(prefers-color-scheme: light)" />
    <img src="assets/brek-lockup-light.svg" height="56" alt="brek" />
  </picture>
  <h3 align="center">Typed config for Node, including secrets.</h3>
  <p align="center">
    <a href="https://brek.logfox.ai">brek.logfox.ai</a>
  </p>
</div>

[![CI](https://github.com/logfoxai/brek/actions/workflows/ci.yml/badge.svg)](https://github.com/logfoxai/brek/actions/workflows/ci.yml)
[![AutoRel](https://img.shields.io/badge/%F0%9F%9A%80%20AutoRel-2D4DDE)](https://github.com/logfoxai/autorel)

Brek is a structured, typed config loader for Node.js — ideal for dynamic environments and securely managing secrets like those in [AWS Secrets Manager](https://github.com/logfoxai/brek-loader-aws-secrets-manager).

Brek stands for **B**locking **R**esolution of **E**nvironment **K**eys.

The database password is a loader. It is not a string in the file.

_config/default.json_

```json
{
  "postgres": {
    "host": "localhost",
    "port": 5432,
    "user": "pguser",
    "password": {
      "[awsSecret]": {"key": "db-password"}
    }
  },
  "port": 3000
}
```

_app.ts_

```typescript
import {getConfig} from 'brek';

const {postgres, port} = getConfig();

console.log(postgres.host); // "localhost"
console.log(postgres.password); // the secret from AWS Secrets Manager
console.log(port); // 3000
console.log(postgres.bar); // undefined, and TypeScript errors at compile time
```

`[awsSecret]` runs at startup. Brek calls AWS Secrets Manager and `postgres.password` is the secret string. Host, port, and user stay in the JSON. Parameter Store, Vault, and a function you write use the same brackets.

## Features

### Out-of-the-box TypeScript support

- Turn runtime errors into compile-time errors. Brek writes a TypeScript type for the configuration object.

### Easy to use, and stable

- All settings live in simple, logic-free `.json` files.
- Adds structure and organization to your configuration.
- See what is being overridden, and where.
- Small, modular, and unit-tested. **No dependencies.**

### Flexible and powerful

- Environment, deployment, and user, with a [sensible merge strategy](site/src/content/docs/merge-strategy.md).
- [Overrides via the CLI](site/src/content/docs/cli-env-overrides.md) without polluting the argument namespace.
- Fast. Runtime work happens once, during app startup.
- Put [environment variables](site/src/content/docs/environment-variables.md) directly in the JSON.

### Dynamic loading

- AWS Secrets Manager, AWS Parameter Store, HashiCorp Vault, or your own function.
- Custom logic lives in [loaders](site/src/content/docs/loaders.md). The config file stays free of code.
- A small plugin interface you can share and reuse.

## Quick start

```bash
npm i brek
```

[Getting started](site/src/content/docs/getting-started.md) covers `default.json`, `brek write-types`, and preloading.

## Contents

Same guides as [brek.logfox.ai](https://brek.logfox.ai). Links are repo-relative, so they work in a checkout and on GitHub.

### Introduction

- [Getting started](site/src/content/docs/getting-started.md)
- [Configuration rules](site/src/content/docs/configuration-rules.md)
- [Merge strategy](site/src/content/docs/merge-strategy.md)

### Configuration

- [CLI and env overrides](site/src/content/docs/cli-env-overrides.md)
- [Environment variables](site/src/content/docs/environment-variables.md)
- [Loaders](site/src/content/docs/loaders.md)

### Reference

- [API](site/src/content/docs/api.md)
- [CLI](site/src/content/docs/cli.md)
- [AWS Lambda](site/src/content/docs/lambda.md)
- [Debugging](site/src/content/docs/debugging.md)
- [Known issues](site/src/content/docs/known-issues.md)

### Project

- [Best practices](site/src/content/docs/best-practices.md)
- [Related projects](site/src/content/docs/related.md)
- [Development](site/src/content/docs/development.md)

## Releases

Merges to `main` release through [AutoRel](https://github.com/logfoxai/autorel). The `next` branch publishes a prerelease. The squash-merge title's conventional commit type sets the semver bump (`feat!:` → major). Do not hand-edit `package.json` version — it stays `0.0.0-autorel` in git; npm gets the real version at publish time.

## License

MIT
