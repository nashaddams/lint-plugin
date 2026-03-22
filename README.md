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
  "lint": {
    "plugins": ["jsr:@nashaddams/lint-plugin"]
  }
}
```

### Excluding rules

```json
{
  "lint": {
    "plugins": ["jsr:@nashaddams/lint-plugin"],
    "rules": {
      "exclude": ["lint-plugin/no-missing-try-catch"]
    }
  }
}
```

Alternatively, each rule can be imported individually, e.g.:

```json
{
  "lint": {
    "plugins": ["jsr:@nashaddams/lint-plugin/no-missing-await"]
  }
}
```
