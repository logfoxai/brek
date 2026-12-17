# Usage with AWS Lambda

AWS Lambda has a read-only file system, except for the temporary `/tmp` directory, which is writable. To handle this, set the environment variable `BREK_WRITE_DIR` to `/tmp`.

You may also want to run `brek load-config` after your build step. Example:

```json
{
  "scripts": {
    "build": "tsc",
    "load-config": "ENVIRONMENT=prod BREK_WRITE_DIR=/tmp brek load-config",
    "prepare": "npm run build && npm run load-config"
  }
}
```

If the loaders must be executed during runtime, then you can use the `await loadConfig()` method in your Lambda handler to ensure the configuration is loaded before your function executes. Don't forget to include `BREK_WRITE_DIR=/tmp` in your Lambda environment variables.
