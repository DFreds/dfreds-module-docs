# User Guide

Convenient Effects adds a new directory to the sidebar.

## Convenient Effects

When the Convenient Effects tab is selected in the sidebar, the app opens showing multiple collapsed folders. You can expand or collapse any folder and hover over an effect for a brief description of what it does. To apply an effect, select any number of tokens on the canvas and then select the effect you want from the list. This will toggle it on or off for all selected tokens.

![The Convenient Effects app in the sidebar](./img/convenient-effects-app.png)

You can also click and drag any effect from the Convenient Effects app onto an actor sheet to apply it to that actor. This is useful for when that actor isn't currently on the canvas.

### Nested Convenient Effects

Some effects group several choices under one entry. For example, Enhance Ability has six options. These nested effects show a trees icon in the app. Clicking one opens a dialog to pick which option to apply.

![Choosing a nested effect](./img/nested-effects.png)

:::info
Built-in nested effects are hidden by default. Toggle the **Show Nested Effects** tree button in the app to display them directly.
:::

### Effects With Levels

Some effects track levels instead of on/off state. For example, Exhaustion in D&D 5e has six levels. These effects show a plus and minus icon in the app. Click the effect to add one level, or Shift-click to remove one level. You can also right-click the effect and choose **Increment** or **Decrement**.

:::info
In D&D 5e 6.0 or later, Exhaustion uses the system's built-in leveled condition. In older versions, it updates the actor's exhaustion value directly. In both cases, the system applies the penalties for each level.
:::

## Modifying Effects

You can create custom effects with Foundry's standard active effect sheet, and edit or delete any existing effect.

### Creating New Folders

Click **Create Folder** to add a folder.

![The Create Folder dialog](./img/creating-folders.png)

### Creating New Effects

Click **Create Effect**, or right-click an existing effect and choose **Duplicate**.

![The context menu of an effect](./img/creating-effects.png)

Creating a new effect opens an active effect sheet with default values. Duplicating an effect fills the sheet with the copied effect's values.

![The active effect sheet](./img/active-effect-sheet.png)

From the sheet header, open **Convenient Config** to adjust Convenient Effects options.

![The Convenient Config window](./img/convenient-config.png)

### Importing and Exporting Custom Effects

Effect folders can be exported to and imported from `.json` files to transfer effects between worlds.

![The context menu of a folder, with Export Data and Import Data](./img/import-export-effects.png)

To export a folder, right-click it and click **Export Data**. Keep the `.json` file extension when saving.

To import effects, right-click a folder, click **Import Data**, and select the exported `.json` file.

:::caution
Importing overwrites the target folder with the effects from the JSON file. Create a new folder first if you want to keep existing effects.
:::

### Restoring Backups

When a system includes built-in effects, click **View Backups** to inspect the original set.

![The Backup Convenient Effects window](./img/backup-effects.png)

Drag a single effect from the Backup window into a folder in the main app to restore it, or use folder export and import to restore a whole folder.

Click **Reset System Effects** to delete existing system effects and restore all backups.

### Automatic Backup Updates

When the module ships new or updated built-in effects, the backups are recreated automatically the next time the world loads. The GM sees a notification when this happens.

This only updates the backups - your active effects are never changed automatically, so customizations are preserved. To update your active effects to match the latest backups, click **Reset System Effects**.

Both the main app and the Backup window show a version number in their header. If the two differ, the backups were updated automatically and your active effects have not been reset yet.

## Using Macros

Any effect can be toggled, added, or removed from macros.

### Drag and Drop Macro Creation

Drag an effect from the app onto the hotbar to create a macro that toggles it on selected tokens.

:::info
D&D 5e also creates its own macro on drop, which can overwrite the hotbar slot. Check the Macros directory if you need the Convenient Effects macro.
:::

### Creating Macros

Convenient Effects provides a macro and module API. See the [Developer Guide](./developer-guide) for details.

#### Example for Toggling Effects on Specific Actors

```js
let fromActorId = game.actors.get('some actor id').uuid; // get UUID from an actor ID
let fromTokenId = canvas.tokens.get('some token id').actor.uuid; // get UUID from a token ID
let fromActorName = game.actors.find(actor => actor.name === 'Merric (Halfling Barbarian)')?.uuid; // get UUID by actor name
game.modules.get("dfreds-convenient-effects").api.toggleEffect({ effectName: 'Bane', uuids: [fromActorId, fromTokenId, fromActorName] });

let actorUuids = canvas.tokens.controlled.map(token => token.actor.uuid); // get UUIDs from controlled tokens
game.modules.get("dfreds-convenient-effects").api.toggleEffect({ effectName: 'Bane', uuids: actorUuids });
```

Passing UUIDs to `toggleEffect` toggles the effect only on the matching actors.

#### Example for Adding Effect

```js
const uuid = canvas.tokens.controlled[0].actor.uuid;
const hasEffectApplied = await game.modules.get("dfreds-convenient-effects").api.hasEffectApplied({ effectName: 'Bane', uuid }); // NOTE that `uuid` is the same as `uuid: uuid`

if (!hasEffectApplied) {
  game.modules.get("dfreds-convenient-effects").api.addEffect({ effectName: 'Bane', uuid });
}
```

This will add the provided effect to the actors that match the UUID.

#### Example for Removing Effect

```js
const uuid = canvas.tokens.controlled[0].actor.uuid;
const hasEffectApplied = await game.modules.get("dfreds-convenient-effects").api.hasEffectApplied({ effectName: 'Bane', uuid });

if (hasEffectApplied) {
  game.modules.get("dfreds-convenient-effects").api.removeEffect({ effectName: 'Bane', uuid });
}
```

This will remove the provided effect from the actors that match the UUID.

#### Example for Customizing Effect

```js
const uuid = canvas.tokens.controlled[0].actor.uuid;
const effectData = game.modules.get("dfreds-convenient-effects").api.findEffect({ effectName: 'Bane' }).toObject();
effectData.name = 'Test';

game.modules.get("dfreds-convenient-effects").api.addEffect({ effectData, uuid });
```

Each effect included in Convenient Effects can be customized before being added. In this example, the Bane effect is copied but renamed to 'Test'.

## Integrating with Midi-QOL

[Midi-QOL](https://foundryvtt.com/packages/midi-qol) can apply Convenient
Effects automatically. When an item or feature is used, Midi-QOL looks for a
Convenient Effect with the same name and applies it to the targets, or to the
user when the item targets itself. For example, casting Bless applies the Bless
effect.

Midi-QOL controls this with its own settings. See the
[Midi-QOL documentation](https://gitlab.com/tposney/midi-qol) for how to enable
it.

## Settings

| Setting                       | Scope | Default     | Description                                                                                                      |
| ----------------------------- | ----- | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| **App Controls Permission**   | World | Game Master | The minimum role required to open and use the Convenient Effects directory.                                      |
| **Create Folders Permission** | World | Game Master | The minimum role required to create new effect folders in the app.                                               |
| **Apply Effects Permission**  | World | Player      | The minimum role required to add or remove Convenient Effects, whether from the app, a macro, or another module. |

**App Controls Permission** and **Create Folders Permission** accept Player,
Trusted Player, Assistant GM, Game Master, or None. Every role at or above the
selected one is granted the capability, and choosing **None** disables it for
everyone, including Game Masters.

**Apply Effects Permission** accepts Player, Trusted Player, Assistant GM, or
Game Master. Game Masters can always apply effects.

:::info
Applying an effect lets a user add or remove it on any actor, not only the
actors they own. This is how a player can cast Bless on an ally or Bane on an
enemy. The GM's client applies the effect on the player's behalf, and it checks
**Apply Effects Permission** first, so a user below that role cannot apply
effects through the app, a macro, or another module. To stop players from
applying effects, set it to **Game Master**.
:::

:::info
Changing **App Controls Permission** requires a reload to take effect.
:::

:::caution
**Create Folders Permission** is not sufficient on its own. A user must also have
Foundry's own permission to create items, otherwise folder creation will still
fail for them.
:::

![Item Permissions](./img/item-permissions.png)

## Required and Recommended Modules

### socketlib

[socketlib](https://foundryvtt.com/packages/socketlib) lets Convenient Effects apply effects through the GM's client when triggered by a player.

When players have access to the Convenient Effects app and enable **Prioritize Targets**, they can apply effects to targeted tokens they do not own. It also enables [Midi-QOL](#integrating-with-midi-qol) to apply matching effects to targeted NPCs and other player characters.

### Lib: DFreds UI Extender

[Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender) registers custom UI elements in Foundry. Convenient Effects uses it to add its directory tab to the sidebar.

### Lib: DFreds Migrations

[Lib: DFreds Migrations](https://foundryvtt.com/packages/lib-dfreds-migrations) handles data migrations when upgrading between versions.

### libWrapper (Recommended)

[libWrapper](https://foundryvtt.com/packages/lib-wrapper/) wraps core Foundry methods safely across modules. A built-in shim is used if it is not installed, though installing libWrapper prevents the fallback notice and avoids conflicts with other modules.

## Helpful Modules

These modules are optional, but they add useful features.

### Times Up

[Times Up](https://foundryvtt.com/packages/times-up) expires effects automatically when their duration runs out. Without it, timed effects must be removed manually.

### DAE

[DAE](https://foundryvtt.com/packages/dae) adds extra expiration triggers (such as after one attack or hit), allows referencing actor data in effect values (e.g. `@abilities.dex.mod`), and supports updating derived fields. Without DAE, some included effects only partially work.

### Midi-QOL

[Midi-QOL](https://foundryvtt.com/packages/midi-qol) automates advantage, disadvantage, and prompts for optional effects such as Bardic Inspiration. It also integrates with Convenient Effects to apply matching effects automatically; see [Integrating with Midi-QOL](#integrating-with-midi-qol).

### Token Magic FX

[Token Magic FX](https://foundryvtt.com/packages/tokenmagic) adds visual effects to tokens when active effects are applied, such as blurring a token under the Blur spell. Requires [DAE](#dae) for the `macro.tokenMagic` effect key.