# Lint plugin

[![JSR](https://jsr.io/badges/@nashaddams/lint-plugin)](https://jsr.io/@nashaddams/lint-plugin)
[![JSR score](https://jsr.io/badges/@nashaddams/lint-plugin/score)](https://jsr.io/@nashaddams/lint-plugin)
[![main](https://github.com/nashaddams/lint-plugin/actions/workflows/tests.yml/badge.svg)](https://github.com/nashaddams/lint-plugin/actions)

## Rules

### `no-missing-await`

### `no-missing-try-catch`

## Usage

```json deno.json
{
  "imports": {
    "@nashaddams/lint-plugin": "jsr:@nashaddams/lint-plugin"
  },
  "lint": {
    "plugins": ["@nashaddams/lint-plugin"]
  }
}
```

### Excluding rules

```json
{
  "lint": {
    "rules": {
      "exclude": ["lint-plugin/no-missing-try-catch"]
    }
  }
}
```

Alternatively, each rule can be imported individually, e.g.:

```json
{
  "imports": {
    "@nashaddams/lint-plugin/no-missing-await": "jsr:@nashaddams/lint-plugin/no-missing-await"
  },
  "lint": {
    "plugins": ["@nashaddams/lint-plugin/no-missing-await"]
  }
}
```
