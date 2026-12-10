---
sidebar_position: 3
tags:
  - premium
  - module
---

# Picky UI

<img src="https://img.shields.io/badge/Premium-aa0000?style=for-the-badge"/>
<a target="_blank" href="https://www.patreon.com/dfreds"><img src="https://img.shields.io/badge/Supporter-3498db?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-picky-ui"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<img src="https://img.shields.io/badge/Version-v2.1.1-007ec6?style=for-the-badge&labelColor=555555" />
<img src="https://img.shields.io/badge/14-fe6a1f?style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version" />
<br/>
<br/>

A Foundry VTT module for hiding parts of the Foundry interface.

## Overview

Picky UI lets you choose which parts of the Foundry interface are shown. Use the
config menus to hide HUD buttons, sidebar directories, and scene control tools.
Use the settings to hide chat notifications, the player list, the hotbar, and
scene navigation. A scene control section is hidden when all of its tools are
turned off.

![Hiding sidebar directories with the Directories Configuration](./img/hide-directories.gif)

## Features

- Toggle HUD buttons on tokens, tiles, and drawings
  - Works with other modules that add controls, including those using [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender)
- Toggle sidebar directories (except Settings)
- Toggle scene controls and tools
  - Hides entire sections when all contained tools are disabled
  - Works with other modules that add controls, including those using [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender)
- Toggle chat notifications, the player list, the hotbar, and scene navigation

## Settings

| Setting                       | Scope  | Default | Description                       |
| ----------------------------- | ------ | ------- | --------------------------------- |
| **Enable Chat Notifications** | Client | Enabled | Show or hide chat notifications.  |
| **Enable Player List**        | Client | Enabled | Show or hide the player list.     |
| **Enable Hotbar**             | Client | Enabled | Show or hide the hotbar.          |
| **Enable Scene Navigation**   | Client | Enabled | Show or hide scene navigation.    |

Three additional config menus open dialogs for finer control:

| Menu               | Description                                   |
| ------------------ | --------------------------------------------- |
| **Directories**    | Configure which sidebar directories appear.   |
| **HUD**            | Configure which HUD buttons appear.           |
| **Scene Controls** | Configure which scene control buttons appear. |

:::info
Choices in the three config menus are stored per player and per game system, so
a layout set up in one system does not carry into a world running another.
:::

Configure the HUD on tokens, tiles, and drawings:

![The HUD Configuration window](./img/hud-config.png)

Configure the sidebar directories:

![The Directories Configuration window](./img/directories-config.png)

Configure the scene controls:

![The Scene Controls Configuration window](./img/scene-controls-config.png)