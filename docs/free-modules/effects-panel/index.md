---
sidebar_position: 4
tags:
  - free
  - module
---

# Effects Panel

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-effects-panel"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-effects-panel"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-effects-panel?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-effects-panel%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A FoundryVTT module that adds a panel of active effects for the selected token.

## Overview

The Effects Panel shows the active effects on the selected token in the top-right
corner of the canvas, so you can see and manage them without opening the
character sheet. Click an effect to see its description, remaining duration, and
expiration status, and click it again to close them. Only one effect is open at
a time. Double-click an effect to open its configuration. Right-click it to
enable, disable, or delete it, depending on your settings.

![The Effects Panel with the details of an effect open](./img/effects-panel.png)

## Features

- View all effects (active, disabled, and passive) on your selected token in a
  convenient panel
- Click an effect to see its name, description, and remaining duration, and
  click again to dismiss it
- Double-click any effect to quickly access its configuration
- Customize right-click behavior to enable, disable, or delete effects with a
  single click
- Configure visibility settings for different effect types and adjust panel
  behavior to match your preferences
- Effects with **Show Icon** set to **Always** are shown in the panel even
  when passive effects are hidden
- Pick individual effects to always show or always hide, so you can surface a
  couple of important passives without turning on every passive. These choices
  are per player, override the visibility settings, and are managed from the
  toggle at the top of the panel
- Use `{{token.<path>}}` in an effect or item description to show a value from
  the token, such as `{{token.name}}`

Select a token, then click an effect to see its details:

![Selecting a token and clicking effects in the panel](./img/effects-panel.gif)

## Showing and Hiding Individual Effects

The toggle button (sliders icon) at the top of the panel enters **manage mode**,
where every effect is shown with an eye badge. Click an effect's icon to flip
whether it shows (open eye) or hides (crossed-out eye). Click the toggle again to
exit; right-click it to clear all choices.

![Hiding an effect in manage mode](./img/manage-mode.gif)

Choices are per player, keyed by effect name, and override the visibility
settings - so you can leave **Show Passive Effects** off and still pin a passive
to show, or hide one noisy effect without disabling its category.

Effects with **Show Icon** set to **Always** in their configuration show by
default, even when **Show Passive Effects** is off. This includes most status
effects added from the token HUD. Use manage mode to hide any you do not want.

## Token Values in Descriptions

Effect descriptions, and the descriptions of the items that provide effects, can
include `{{token.<path>}}` placeholders. When the panel shows the description,
it replaces each placeholder with that value from the token. For example:

```text
{{token.name}} is blinded and cannot see.
```

shows as "Goblin is blinded and cannot see." for a token named Goblin.

Any property on the token can be used, such as `{{token.name}}` or
`{{token.elevation}}`. The token is the selected token. If no token is selected,
it is your assigned character's token, or its prototype token if it is not on
the scene. A placeholder that does not match a property is left as written.

## Settings

| Setting                                          | Scope  | Default  | Description                                                                       |
| ------------------------------------------------ | ------ | -------- | --------------------------------------------------------------------------------- |
| **Show Disabled Effects**                        | Client | Enabled  | Show disabled effects in the panel with a grey tint.                              |
| **Show Passive Effects**                         | Client | Disabled | Show passive effects in the panel.                                                |
| **Show Duration Overlays**                       | Client | Enabled  | Show an overlay icon over each effect indicating its duration.                    |
| **Allow Right-Clicking on Item Effects**         | Client | Disabled | Allow the right-click behavior to run on effects provided by items.               |
| **Icon Size**                                    | Client | 42       | The size of the icons in the panel, from 16 to 100.                               |
| **Passive Effects Right-Click Behavior**         | Client | Disable  | What right-clicking a passive effect does.                                        |
| **Temporary Effects Right-Click Behavior**       | Client | Dialog   | What right-clicking a temporary effect does.                                      |
| **Passive Effects Shift Right-Click Behavior**   | Client | Disable  | What shift right-clicking a passive effect does.                                  |
| **Temporary Effects Shift Right-Click Behavior** | Client | Delete   | What shift right-clicking a temporary effect does.                                |
| **Allow Right-Click**                            | World  | Player   | The minimum role required to run the right-click behavior on an effect.           |
| **View Permission**                              | World  | Player   | The minimum role required to see the effects panel at all.                        |
| **View Details Permission**                      | World  | Player   | The minimum role required to see effect details such as duration and description. |

The four right-click behaviors each accept **Dialog** (prompt for what to do),
**Delete**, or **Disable**. The three permissions each accept Player, Trusted
Player, Assistant GM, Game Master, or None, where **None** disables that
capability for everyone.

Firefox opens its own context menu on shift right-click, so Firefox users
should alt right-click instead to run the shift right-click behaviors.

:::tip
Per-effect show/hide choices (see [Showing and Hiding Individual
Effects](#showing-and-hiding-individual-effects)) take precedence over **Show
Passive Effects** and **Show Disabled Effects**.
:::

## Helpful Modules

While not strictly required, the functionalities provided by these modules
drastically improve the usage of the features in this module.

- [DFreds Convenient Effects](https://foundryvtt.com/packages/dfreds-convenient-effects) by DFreds -
Includes a ton of pre-configured effects for the DnD 5e system. It also adds a
description box to the active effect config sheet which will be displayed on the
effects panel.
- [Times Up](https://foundryvtt.com/packages/times-up) by tim posney - Deletes
effects when their time is up or after a certain number of rounds or turns
