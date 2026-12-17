# Recommended best practices

- `default.json` should contain all of your local development settings, and then "progressively enhance" from there.
- Use AWS Secrets Manager or Hashicorp Vault to store your sensitive information and use a [loader](./loaders.md) to load them.
