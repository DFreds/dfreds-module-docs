---
sidebar_position: 6
tags:
  - premium
  - module
---

# Status Effects

<img src="https://img.shields.io/badge/Premium-aa0000?style=for-the-badge"/>
<a target="_blank" href="https://www.patreon.com/dfreds"><img src="https://img.shields.io/badge/Supporter-3498db?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-status-effects"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<img src="https://img.shields.io/badge/Version-v3.2.7-007ec6?style=for-the-badge&labelColor=555555" />
<img src="https://img.shields.io/badge/14-fe6a1f?style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version" />
<br/>
<br/>

A Foundry VTT module for configuring and editing token HUD status effects.

## Overview

Status Effects lets you choose which status effects appear on the token HUD. Use
the config sheet to create, edit, delete, and reorder them. You can add statuses
for your own mechanics and remove the default ones your campaign does not use.

![Custom status effects in the token HUD](./img/status-effects.png)

## Features

- Add a status effects button to the token HUD
- Show effect names next to icons in the token HUD, or switch to icons only
- Click an effect in the token HUD to toggle it, or right-click to toggle it as an overlay
- Create, edit, duplicate, unlink, delete, and drag to reorder status effects from a config sheet
- Drag and drop effects onto the config sheet from items, actors, or Convenient Effects
- Import and export status effects as JSON from the config sheet
- Optionally show effect descriptions in the config sheet
- Optionally hide the default status effects HUD button
- Open the config sheet from a button in the Settings sidebar
- Keep effects dragged from Convenient Effects linked so edits and toggling stay in sync
- Control status effects from macros and modules through the public API

Click the status effects button in the token HUD, then click an effect to
toggle it, or right-click it to toggle it as an overlay:

![Toggling status effects from the token HUD](./img/token-hud.gif)

## Settings

| Setting                         | Scope  | Default         | Description                                                                          |
| ------------------------------- | ------ | --------------- | ------------------------------------------------------------------------------------ |
| **Hide Default Status Effects** | World  | Disabled        | Hide the default token HUD status effects button.                                    |
| **Token HUD Style**             | Client | Icons and Names | Choose how status effects are shown in the token HUD: Icons Only or Icons and Names. |

Alongside it is one config menu:

| Menu               | Description                                        |
| ------------------ | -------------------------------------------------- |
| **Status Effects** | Configure the status effects available on the token HUD. |

**Status Effects** also appears as a button in the Settings sidebar, under the
**Module Settings** heading. It opens the same window, and only GMs can see it.

Configure your status effects:

![The Status Effects config window](./img/config.png)

Click **Add Status Effect** to create your own:

![Adding a new status effect](./img/add-status-effect.gif)

## Required Modules

- [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender) by DFreds - Registers custom UI elements in Foundry, including the token HUD and Settings sidebar buttons.
- [Lib: DFreds Migrations](https://foundryvtt.com/packages/lib-dfreds-migrations) by DFreds - Runs and tracks data migrations.

## Recommended Modules

- [libWrapper](https://foundryvtt.com/packages/lib-wrapper) by ruipin - Wraps
  core Foundry methods safely across modules. A built-in shim is used if it is
  not installed.

## Helpful Modules

These modules are optional, but they add useful features.

- [DFreds Convenient Effects](https://foundryvtt.com/packages/dfreds-convenient-effects) by DFreds - Adds a sidebar directory of toggleable active effects. Effects dragged into Status Effects stay linked so edits and toggling stay in sync.
