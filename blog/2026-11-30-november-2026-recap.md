---
title: November 2026 Module Updates
authors: dfreds
tags: [module-news]
---

![November 2026 Recap](./img/2026-11-30-november-2026-recap.webp)

Hope November has given you plenty of good food and time around the table!

<!-- truncate -->

Here is what changed across my modules since the last update.

## Premium Modules

### DFreds Clipboard
*v3.1.5*

**Fixed**
- Lowering Max Items now trims the clipboard history on the next copy instead of removing only one item per copy.
- Token labels no longer show empty parentheses.
- Tile labels keep the full file name when it has more than one dot.
- Sound labels and hints now show paths that contain a percent sign.
- The tile occlusion hint can now be translated.

### DFreds Picky UI
*v2.1.1*

**Fixed**
- Each token HUD palette button (such as effects or conditions) can now be hidden on its own instead of hiding or showing all palette buttons together.
- Hiding the sidebar tab that is currently open now switches to another visible tab.
- Scene control groups and tools added by other modules now show in the Scene Controls Configuration.
- Settings for scene control tools and HUD buttons with a dash in their name now save correctly.

### DFreds Comprehensive Keybinds
*v2.1.1*

**Fixed**
- Select Directory keybinds now skip sidebar tabs you cannot see.
- Select Directory keybinds now expand a collapsed sidebar.
- Close Active App no longer gets stuck on a window that is closing.

### DFreds Triggers
*v1.2.2*

**Fixed**
- Combat-wide triggers now fire for every combatant, not just the first ones.

## Free Modules

### DFreds Convenient Effects
*v9.3.0*

**New**
- A new Apply Effects Permission setting lets you choose the minimum role that can add or remove Convenient Effects on any actor, whether through the app, a macro, or another module.

**Fixed**
- The App Controls Permission setting now also applies to the app keybindings.
- Toggle Status Effect in the effect menu is now shown only to GMs.
- Adding an effect with nested effects from the menu now asks which one to add once, instead of once per token.
- Closing the nested effect dialog no longer logs an error.
- Effects with nested effects that have the same name can now be told apart in the dialog.
- Effects with an empty nested effects list can now be dragged to the hotbar.
- Dropping an effect on the hotbar keeps the macro in the slot it was dropped on.
- Duplicating an effect now opens the copy's sheet, and the copy no longer shares the original's ID.
- The Convenient Effects app now stays up to date when its tab is not active.
- Selected tokens without an actor no longer cause errors when adding or removing effects.
- Notification messages are now translatable.
- In dnd5e, Divine Word conditions are now removed when the Divine Word effect is removed.
- In dnd5e, Rage now finds the Barbarian class by its identifier, so renamed or translated Barbarian classes work.

### DFreds Effects to Chat
*v3.1.0*

**New**
- A new Send Chat Messages setting lets you choose whether to post on add or remove, on add only, or on remove only.
- Effects that expire as time passes now post an "Expired" message.
- Effect descriptions in chat now show links and formatting.
- Effect names in chat are now translated.

**Fixed**
- Owner messages now go to every user who owns the actor.
- Users no longer see messages that the Chat Message Permission setting hides from them.
- No messages are posted for actors inside a compendium.

### DFreds Droppables
*v6.2.3*

**Fixed**
- Dropping files on an open compendium now creates documents inside it.
- Dropping compendium folders of actors onto the canvas now imports them and creates the tokens.
- Dropped images now become the scene level background.
- The type prompt now shows before uploading and displays the right text for items.
- Text files on the notes layer no longer need upload permission.
- JSON imports no longer keep the exported ownership, matching core Foundry behavior.
- Default names for dropped URLs are now translatable.

### DFreds Effects Panel
*v6.2.6*

**Fixed**
- Expired effects now show an expired badge instead of disappearing.
- The panel now refreshes when the combat round or turn changes.
- The panel now refreshes when items are added to or removed from the actor.
- Dragging the panel with the right mouse button no longer triggers the right-click action.
- The "From" header now only shows for effects that come from an item.
- Hiding or showing an effect now saves correctly when its name has a dot.

### DFreds Chat Pins
*v6.1.3*

**Fixed**
- The pin button now shows up in the chat popout.
- Jumping to a pin now works when the pinned message is not loaded yet.
- Pinning an older message while the Pin Log is open no longer shows it twice.
- Clearing the chat while keeping pins now updates the chat for all users, with no duplicate messages in the chat popout.
- The Pin Permission setting now notes that pinning other users' messages needs socketlib and a connected GM.

### Lib: DFreds UI Extender
*v2.6.1 to v2.7.0*

**New**
- Developers can now add whole new scene controls with their own tools.
- Developers can now add a tool to any scene control with `registerSceneControlTool`, while registering a single tool with `registerSceneControl` is now deprecated.
- Added a Scene Control Tools tab to the Registration Config window.

**Fixed**
- Registered scene control tools keep their positions when the controls are rebuilt.
- The registration config now opens on the first module tab and its first subtab.

### DFreds Notifications
*v1.1.2*

**Fixed**
- Right-side notifications no longer overlap the sidebar.
- Muted notifications now update in the history.
- Messages are only translated when requested.
- Other modules can now find notifications this module shows.

### DFreds Obvious Settings
*v3.0.1*

**Fixed**
- Settings without a hint now also show their default value when changed.
- Settings that store objects are no longer always marked as changed.
- Default values that contain special characters now display correctly.
- The "Default" label can now be translated.

### DFreds Pocket Change
*v6.0.1*

**Fixed**
- Currency is no longer generated twice when more than one GM is connected.
- Tokens are skipped with a warning when a treasure formula fails to roll.
- Tokens are skipped when the tier attribute is not a number.
- Treasure config roll tables now match the core roll table layout.

### DFreds Hidden Token Effects
*v2.0.2*

**Fixed**
- The combat tracker now lists the overlay effect the same way the token shows it.
- Token effects and the combat tracker now update when ownership or the permission level setting changes.
