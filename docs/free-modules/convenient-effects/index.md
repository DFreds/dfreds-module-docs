---
sidebar_position: 2
tags:
  - free
  - module
---

# Convenient Effects

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-convenient-effects"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-convenient-effects"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-convenient-effects?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-convenient-effects%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT module for creating and toggling active effects from a sidebar directory.

Pre-built effects are included for D&D 5e and SW5e, and you can create custom effects in any system.

## Overview

Convenient Effects adds a sidebar directory of active effects. Select a token and
click an effect to add or remove it. Pre-built effects for common spells and
conditions are included for D&D 5e and SW5e, and you can create your own in any
system. The included effects work with Midi-QOL, DAE, and Times Up to track
durations and conditions automatically.

## Features

- Add a sidebar directory for toggleable active effects
- Create, edit, organize, and share custom active effects
- Use pre-built effect sets for D&D 5e and SW5e
- Integrate with Midi-QOL, Times Up, DAE, and Token Magic FX
- Open the directory in the sidebar or as a floating window via keybindings
- Control effects from macros and modules through the public API

## Quick Start

1. Open the Convenient Effects tab in the sidebar
1. Select a token and click an effect to toggle it on or off

![Toggling effects on a token from the Convenient Effects app](./img/apply-effects.gif)

## Advanced Usage

See the [User Guide](./user-guide) for full usage details and settings.

For macro examples and module integration, see the [Developer Guide](./developer-guide).

## Required Modules

- [socketlib](https://foundryvtt.com/packages/socketlib) by Farling - Handles socket communication between players and the GM.
- [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender) by DFreds - Registers custom UI elements in Foundry.
- [Lib: DFreds Migrations](https://foundryvtt.com/packages/lib-dfreds-migrations) by DFreds - Runs and tracks data migrations.

## Recommended Modules

- [libWrapper](https://foundryvtt.com/packages/lib-wrapper) by ruipin - Wraps
  core Foundry methods safely across modules. A built-in shim is used if it is
  not installed.

## Helpful Modules

These modules are optional, but they add useful features.

- [Times Up](https://foundryvtt.com/packages/times-up) by Tim Posney - Expires
  effects automatically when their duration runs out.
- [DAE](https://foundryvtt.com/packages/dae) by Tim Posney - Adds extra
  expiration triggers (such as after one attack) and actor data references in
  effect values.
- [Midi-QOL](https://foundryvtt.com/packages/midi-qol) by Tim Posney - Automates
  advantage, disadvantage, and applying matching Convenient Effects when items
  or spells are used.
- [Token Magic FX](https://foundryvtt.com/packages/tokenmagic) by SecretFire -
  Adds visual effects to tokens when active effects are applied. Requires DAE.
- [DFreds Triggers](../../premium-modules/triggers) by DFreds - Runs actions
  when events happen in your world. With both modules active, adds actions under
  Effects to add, remove, and toggle a Convenient Effect by name.