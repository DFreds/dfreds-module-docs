# Developer Guide

Convenient Effects exposes an API, a hook, and document flags for module authors and macro writers.

## API

The entirety of the API is documented in this file: [index.d.ts](https://github.com/DFreds/dfreds-convenient-effects/blob/main/types/convenientEffects/index.d.ts).

It can be accessed via `game.modules.get("dfreds-convenient-effects").api`.

:::warning
As of Convenient Effects v8.0.0, the API moved from `game.dfreds.effectInterface`
to `game.modules.get("dfreds-convenient-effects").api` to be consistent with
best practices from other modules.

`game.dfreds.effectInterface` will be removed in v9.0.0.
:::

:::info
The module automatically keeps the backup effects up to date: when the built-in
effects change, the backups are deleted and recreated the next time the world
loads. A `resetBackupEffects()` API method is available to trigger this same
backups-only reset on demand, without affecting active effects or forcing a
world reload. `resetSystemInitialization()` is unchanged - it always resets
both backups and active effects and forces a reload.
:::

## Hooks

Convenient Effects provides the following hook:

- `dfreds-convenient-effects.ready` - Called when Convenient Effects finishes initializing and the API is ready.

## Data Flags

Convenient Effects uses its own flags on `ActiveEffect` documents, stored at `activeEffect.flags['dfreds-convenient-effects']?.['{flagName}']` or read with `activeEffect.getFlag('dfreds-convenient-effects', '{flagName}')`.

You can also view these in an effect's Convenient Config window.

- `ceEffectId` - `string` - Internal Convenient Effect identifier, automatically set to `ce-${effect.name.slugify()}`
- `isBackup` - `boolean` - Whether the effect is a backup effect
- `isConvenient` - `boolean` - Whether the effect or folder belongs to Convenient Effects
- `isTemporary` - `boolean` - Whether the effect displays as temporary (typically set when an effect has a duration or `statusId`)
- `isDynamic` - `boolean` - Internal flag indicating that effect data changes dynamically
- `isViewable` - `boolean` - Whether the effect or folder is shown in the app
- `nestedEffectsIds` - `string[]` - List of nested effect IDs (`ceEffectId`) offered in the selection prompt
- `subEffectsIds` - `object[]` - List of sub-effect IDs (`ceEffectId`) applied as dependencies of the effect
- `otherEffectsIds` - `object[]` - List of other effect IDs (`ceEffectId`) applied alongside the effect, not as dependencies
- `folderColor` - `string` - Display color for the folder in the app