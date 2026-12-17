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

Brek loads JSON config, merges environment, deployment, and user overrides, and resolves loaders before your process handles a request. It writes a TypeScript type for that object, so a missing key is a compile error.

Brek stands for **B**locking **R**esolution of **E**nvironment **K**eys.

```typescript
import {getConfig} from 'brek';

const {foo, baz, quux} = getConfig();
```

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
