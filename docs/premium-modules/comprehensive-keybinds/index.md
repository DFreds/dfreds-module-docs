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

A Foundry VTT module that adds keybindings for standard Foundry actions.

## Overview

Comprehensive Keybinds adds keyboard shortcuts for selecting scene controls and
their tools, switching sidebar directories, expanding or collapsing the sidebar,
changing the message mode, and closing windows. Every keybinding can be
rebound in Foundry's Controls Configuration window.

![The module's keybindings in Controls Configuration](./img/keybindings.png)

## Features

- Add keybindings for the following actions:
  - Control selection (tokens, lights, templates, etc.)
    - Default keybindings: `Ctrl+(1-9, 0, -, =)`
  - Tool selection (within tokens, selection, measure, etc.)
    - Default keybindings: `Ctrl+Shift+(1-9, 0, -, =)`
  - Directory selection (actors, items, scenes, etc.)
    - Default keybindings: `Shift+Alt+(1-9, 0, -, =)`
  - Toggling directory expansion
    - Default keybinding: `Alt+Backspace`
  - Changing message mode (public, GM, blind, self, in character)
    - Default keybindings: `Ctrl+Alt+(Arrow keys, Numpad 0)`
  - Closing the most recent active window only
    - Default keybinding: `Shift+Escape`
  - Closing all open windows
    - No default keybinding; bind **Close Active App** to `Escape` and this to `Shift+Escape` to swap Foundry's default `Escape` behavior

Switch scene controls with `Ctrl` + a number, and the tools within them with
`Ctrl+Shift` + a number:

![Switching scene controls and tools with the keyboard](./img/scene-controls.gif)

Switch sidebar directories with `Shift+Alt` + a number, and collapse or expand
the sidebar with `Alt+Backspace`:

![Switching sidebar directories with the keyboard](./img/directories.gif)
