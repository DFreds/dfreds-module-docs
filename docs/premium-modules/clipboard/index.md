---
sidebar_position: 1
tags:
  - premium
  - module
---

# Clipboard

<img src="https://img.shields.io/badge/Premium-aa0000?style=for-the-badge"/>
<a target="_blank" href="https://www.patreon.com/dfreds"><img src="https://img.shields.io/badge/Supporter-3498db?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-clipboard"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<img src="https://img.shields.io/badge/Version-v3.1.5-007ec6?style=for-the-badge&labelColor=555555" />
<img src="https://img.shields.io/badge/14-fe6a1f?style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version" />
<br/>
<br/>

A FoundryVTT module that adds a clipboard application to the game that keeps track of the items you copied.

## Overview

Clipboard keeps a history of what you copy instead of only the most recent item.
Each layer - tokens, tiles, walls, and the rest - gets its own clipboard button
and its own history, and you can paste back any entry individually or all at
once. The history persists across scenes, so you can copy from one and paste
into another.

## Features

- Adds a clipboard button to each layer (tokens, tiles, walls, etc.) that opens a convenient clipboard interface
- Maintains a history of copied items for each layer, making it easy to paste previously copied items individually or all at once
- Remembers copied items between scenes, so you can copy from one scene and paste into another
- Customize how many items are stored in the clipboard history through module settings

## Showcase

Open the clipboard from the clipboard button in the layer's tools. Each copy
with Ctrl + C adds an entry, and objects copied together share one entry:

![Copying tokens into the clipboard history](./img/copy-tokens.gif)

Right-click an older entry and choose **Copy**, then paste it with Ctrl + V:

![Pasting an older entry from the clipboard history](./img/paste-from-history.gif)

Each layer keeps its own history. Tokens:

![The clipboard history for tokens](./img/clipboard-tokens.png)

Walls:

![The clipboard history for walls](./img/clipboard-walls.png)

## Settings

| Setting       | Scope  | Default | Description                                                              |
| ------------- | ------ | ------- | ------------------------------------------------------------------------ |
| **Max Items** | Client | 10      | The maximum number of items held on the clipboard at once, from 1 to 50. |

## Keybindings

You can toggle the clipboard application with `Ctrl+Shift+C` by default.

## Required Modules

- [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender) by DFreds - A library that makes it easy to add new UI elements to Foundry

## Recommended Modules

- [libWrapper](https://foundryvtt.com/packages/lib-wrapper) by ruipin - A
  library that wraps core Foundry methods to make it easier for module
  developers to add functionality. Note that if you for some reason don't want
  to install this, a shim will be used instead.
