---
sidebar_position: 6
tags:
  - free
  - module
---

# Hidden Token Effects

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-hidden-token-effects"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-hidden-token-effects"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-hidden-token-effects?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-hidden-token-effects%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT module that hides effect icons on tokens.

## Overview

Hidden Token Effects hides the effect icons on a token from users who do not have
enough ownership of the effect's actor or item. One setting controls the
ownership level needed. By default, players see the icons on tokens they own and
not on other tokens. Overlay effects are always shown.

The Game Master sees every effect icon:

![The Game Master's view, with every effect icon shown](./img/gm-view.png)

A player who owns only the Cleric sees the Cleric's icons. On the Bandit and
the Bandit Archer, which the player does not own, the icons are hidden. The
large Burning overlay on the Bandit Archer still shows, because overlays always
appear:

![A player's view of the same tokens](./img/player-view.png)

## Features

- Hide effect icons on tokens whose actor or item the user does not own
- Configure the required ownership level (disabled, none, limited, observer, or owner)
- Keep overlay icons visible regardless of ownership

## Settings

| Setting              | Scope | Default | Description                                                |
| -------------------- | ----- | ------- | ---------------------------------------------------------- |
| **Permission Level** | World | Owner   | The ownership level a user needs to see a token's effects. |

**Permission Level** accepts:

- **Disabled** - turn the hiding off, so every effect icon is visible to everyone
- **None** - no ownership required, so every effect icon is visible
- **Limited** - limited ownership or higher
- **Observer** - observer ownership or higher
- **Owner** - only users who own the effect's actor or item

:::info
Changing this redraws the effects on every token immediately, with no reload
required.
:::

:::note
Overlay effects are exempt from this setting and are always drawn, whatever the
permission level.
:::

## Recommended Modules

- [libWrapper](https://foundryvtt.com/packages/lib-wrapper) by ruipin - Wraps
  core Foundry methods safely across modules. A built-in shim is used if it is
  not installed.
