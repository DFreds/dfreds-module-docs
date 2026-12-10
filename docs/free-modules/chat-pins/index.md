---
sidebar_position: 1
tags:
  - free
  - module
---

# Chat Pins

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-chat-pins"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-chat-pins"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-chat-pins?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-chat-pins%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT module for pinning messages in the chat log.

## Overview

Chat Pins lets you right-click any chat message to pin it. Pinned messages
collect in a separate Chat Pins Log, opened with the pin button above the message
box. From there you can unpin a message or jump to it in the chat log. Pinned
messages stay when you flush the chat log.

![The Chat Pins Log next to the chat log](./img/chat-pins.png)

## Features

- Pin or unpin any message by right-clicking it
- View pinned messages in a separate Chat Pins Log opened from the button above the message box
- Jump to a pinned message in the main chat log by right-clicking it in the Chat Pins Log
- Keep pinned messages intact when flushing the chat log

Right-click a message and choose **Pin Message**:

![Pinning a chat message](./img/pin-message.gif)

Open the Chat Pins Log with the pin button above the message box. Right-click a
pin and choose **Jump to Pin** to scroll the chat log to it:

![Opening the Chat Pins Log and jumping to a pin](./img/pin-log.gif)

## Settings

| Setting            | Scope | Default     | Description                                         |
| ------------------ | ----- | ----------- | --------------------------------------------------- |
| **Pin Permission** | World | Game Master | The minimum role required to pin or unpin messages. |

**Pin Permission** accepts Player, Trusted Player, Assistant GM, Game Master, or
None. Choosing None disables pinning for everyone.

:::info
Meeting the role requirement lets you pin messages you own outright. Pinning
messages owned by *other* people additionally needs socketlib, since those
requests are routed through a connected GM - see below.
:::

## Recommended Modules

- [libWrapper](https://foundryvtt.com/packages/lib-wrapper) by ruipin - Wraps
  core Foundry methods safely across modules. A built-in shim is used if it is
  not installed.

- [socketlib](https://foundryvtt.com/packages/socketlib) by Farling -
  Allows any user with the required role to pin any message, by routing the
  request through a connected GM. Without it, users can only pin and unpin
  messages they own, and the option is hidden entirely on messages they do not.
