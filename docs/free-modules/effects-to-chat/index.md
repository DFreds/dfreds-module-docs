---
sidebar_position: 5
tags:
  - free
  - module
---

# Effects to Chat

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-effects-to-chat"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-effects-to-chat"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-effects-to-chat?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-effects-to-chat%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A FoundryVTT module that sends added and removed effects to the chat.

## Overview

Effects to Chat posts a chat message whenever an effect is added to, removed
from, or expires on an actor, so effect changes are visible without digging
through actor sheets. Messages can include the effect's description, and who
sees them is controlled by role.

![Applying and removing effects posts chat messages](./img/effects-to-chat.gif)

## Features

- Sends chat messages when an effect is added, removed, or expires
- Configure if messages should be sent on add and remove, on add only, or on remove only
- Configure if the effect description should be shown or not
- Control the minimum role that can see the messages
- Optionally send the messages to the owners of the affected actor, regardless of role
- Aura effects from Chris's Premades are not sent to chat, since they are added
  and removed as tokens move

![Chat messages for effects that were applied and removed](./img/showcase.png)

## Settings

| Setting                      | Scope | Default          | Description                                                                                                 |
| ---------------------------- | ----- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| **Chat Message Permission**  | World | Game Master      | The minimum role required to see chat messages when effects are applied or removed.                         |
| **Send Chat Messages**       | World | On Add or Remove | When to send chat messages for effects. Effects that expire count as being removed.                         |
| **Show Effect Descriptions** | World | On Add or Remove | When to include the effect's description in the chat message.                                               |
| **Send Chat to Actor Owner** | World | Disabled         | Send effect messages to the users who own the affected actor, even if their role would otherwise hide them. |

**Chat Message Permission** accepts Player, Trusted Player, Assistant GM, or
Game Master.

A player whose role is too low to see the message does not see it for their own
changes either, as long as a Game Master is connected. With no Game Master
connected, the player who made the change sees the message.

**Send Chat Messages** accepts:

- **On Add or Remove** - send a message when an effect is applied or removed
- **On Add Only** - send a message only when an effect is applied
- **On Remove Only** - send a message only when an effect is removed or expires

**Show Effect Descriptions** accepts:

- **On Add or Remove** - include the description in every message
- **On Add Only** - include it when an effect is applied, but not when removed
- **Never** - omit it entirely
