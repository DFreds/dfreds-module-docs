---
sidebar_position: 2
tags:
  - premium
  - module
---

# Comprehensive Keybinds

<img src="https://img.shields.io/badge/Premium-aa0000?style=for-the-badge"/>
<a target="_blank" href="https://www.patreon.com/dfreds"><img src="https://img.shields.io/badge/Supporter-3498db?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-comprehensive-keybinds"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<img src="https://img.shields.io/badge/Version-v2.1.1-007ec6?style=for-the-badge&labelColor=555555" />
<img src="https://img.shields.io/badge/14-fe6a1f?style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version" />
<br/>
<br/>

A FoundryVTT module that adds keybinds to standard Foundry actions.

## Overview

Comprehensive Keybinds adds keyboard shortcuts for actions that Foundry only
exposes through the interface: selecting scene controls, selecting the tools
within them, and switching sidebar directories. It also binds toggling directory
expansion, changing the message mode, and closing the most recent window. Every
keybind is rebindable through Foundry's own controls configuration.

![The module's keybindings in Controls Configuration](./img/keybindings.png)

## Features

- Adds keybindings for the following actions:
  - Control selection (tokens, lights, templates, etc.)
    - Default keybinds are Ctrl + (1-9, 0, -, =)
  - Tool selection (within tokens, selection, measure, etc.)
    - Default keybinds are Ctrl + Shift + (1-9, 0, -, =)
  - Directory selection (actors, items, scenes, etc.)
    - Default keybinds are Shift + Alt + (1-9, 0, -, =)
  - Toggling directory expansion
    - Default keybind is Alt + Backspace
  - Changing message mode (public, GM, blind, self, IC)
    - Default keybinding is Ctrl + Alt + (Arrow keys, Numpad 0)
  - Closing the most recent active window only
    - Default keybinding is Shift + Escape
  - Closing all open windows
    - No default keybinding. Bind Close Active App to Escape and this to Shift + Escape to swap Foundry's default Escape behavior

Switch scene controls with Ctrl + a number, and the tools within them with
Ctrl + Shift + a number:

![Switching scene controls and tools with the keyboard](./img/scene-controls.gif)

Switch sidebar directories with Shift + Alt + a number, and collapse or expand
the sidebar with Alt + Backspace:

![Switching sidebar directories with the keyboard](./img/directories.gif)
