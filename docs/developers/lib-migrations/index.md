---
sidebar_position: 1
tags:
  - developer
  - library
---

# Lib: Migrations

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/lib-dfreds-migrations"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/lib-dfreds-migrations"><img src="https://img.shields.io/github/v/release/DFreds/lib-dfreds-migrations?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Flib-dfreds-migrations%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT library for running and tracking module data migrations.

## Overview

Lib: Migrations runs data migrations for a module when the shape of its stored
data changes. You register your module, define its migrations, and call the run
method. The library never runs migrations on its own. It keeps track of which
migrations have succeeded, so they are not applied twice.

This is a library. It does nothing on its own, so install it only if a module
requires it.

## Features

- Define and track versioned data migrations through a structured API
- Includes TypeScript type definitions in the repository

## Usage

To use the library in your module:

- Use the `migrations.setup` hook (fired during Foundry's `setup` hook) to register your module and its migrations on the provided `migrations` instance
- Use the `migrations.ready` hook (fired during Foundry's `ready` hook) to run your migrations
- Or access `window.migrations` (available globally as `migrations`) to register and run migrations wherever needed

:::info
Everything is ready to migrate once Foundry's `ready` hook completes, though you can run migrations earlier using the global `migrations` instance.
:::

:::warning
You cannot register your module or any migrations during Foundry's `init` hook.
:::

### General Guidelines

- Call the run method yourself. The library does not assume when your module's migrations should execute.
- Calling run on every load is safe: migrations that have already succeeded are not re-run.
- Make each migration idempotent in case migration tracking data is ever cleared, by checking existing state before modifying it.
- If a migration fails, it is not marked as completed and will be retried on the next run.
- If a migration fails, later migrations (ordered by date) are skipped so they do not run against an unexpected data shape.

## Hooks

- `migrations.init` - Called once on Foundry's `init` hook right after the `migrations` instance is created. Receives the `migrations` instance. Do not register modules or migrations here; use `migrations.setup`.
- `migrations.setup` - Called once on Foundry's `setup` hook. Register your module and migrations using the provided `migrations` instance.
- `migrations.ready` - Called once on Foundry's `ready` hook. Run your migrations here.
- `migrations.run` - Called after each migration executes during `runAll`. Receives the migration and a boolean indicating whether it succeeded. Only runs on the active GM's client.

## API Methods

See the full API definitions in [types/migrations/index.d.ts](https://github.com/DFreds/lib-dfreds-migrations/blob/main/types/migrations/index.d.ts).

## Sample

See the sample setup in [src/ts/sample.ts](https://github.com/DFreds/lib-dfreds-migrations/blob/main/src/ts/sample.ts).

For a real-world example, see how DFreds Convenient Effects switched from a custom migration setup to this library:

- [Add migration types](https://github.com/DFreds/dfreds-convenient-effects/commit/ba184250de9ff732dde2dbff5c4d81f9de369faf)
- [Use lib-dfreds-migrations](https://github.com/DFreds/dfreds-convenient-effects/commit/f3129913b2ec3db02393a8a1dd952e74ec59388f)
