---
sidebar_position: 8
tags:
  - free
  - module
---

# Obvious Settings

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-obvious-settings"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-obvious-settings"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-obvious-settings?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-obvious-settings%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT module that shows setting scope and non-default values in Foundry's settings window.

## Overview

Obvious Settings adds an icon to each setting in Foundry's settings window. A
globe marks world settings, which apply to everyone. A user icon marks client
settings, which are personal to each player. It also marks any setting that has
been changed from its default and shows the default value.

![Scope icons, and a changed setting marked with its default](./img/showcase.png)

## Features

- Display whether each setting is client-scoped or world-scoped
- Highlight settings that differ from their default value and show the default
- Optionally display hidden settings (`config: false`) as read-only entries in the settings window

After a setting is changed and saved, it is marked the next time the settings
window opens:

![Changing a setting and seeing it marked](./img/change-setting.gif)

When **Show Hidden Settings** is enabled, settings registered with `config: false`
appear as read-only entries at the bottom of each category:

![Hidden settings shown as read-only entries in the settings window](./img/hidden-settings.png)

## Settings

| Setting                         | Scope  | Default  | Description                                                                                                                |
| ------------------------------- | ------ | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Show Non-Default Indicators** | Client | Enabled  | Mark settings that are not set to their default value with an indicator, and show the default value below them.            |
| **Show Hidden Settings**        | Client | Disabled | Show hidden settings (registered with `config` set to `false`) as read-only entries at the bottom of each settings tab.    |

:::info
The world/client scope icons described above are always shown and are not
configurable.
:::
