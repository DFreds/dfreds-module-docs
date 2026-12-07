---
sidebar_position: 5
tags:
  - premium
  - module
---

# Triggers

<img src="https://img.shields.io/badge/Premium-aa0000?style=for-the-badge"/>
<a target="_blank" href="https://www.patreon.com/dfreds"><img src="https://img.shields.io/badge/Supporter-3498db?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://foundryvtt.com/packages/dfreds-triggers"><img src="https://img.shields.io/badge/Download-2e2e2e?style=for-the-badge"/></a>
<br />
<img src="https://img.shields.io/badge/Version-v1.2.2-007ec6?style=for-the-badge&labelColor=555555" />
<img src="https://img.shields.io/badge/14-fe6a1f?style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version" />
<br/>
<br/>

A FoundryVTT module that adds user defined triggers and actions.

## Overview

Triggers allows you to define events, conditions, and actions to help automate
your game. You pick the event to watch for, add conditions that narrow down
when it fires, and then list the actions to run. All triggers can be setup
through the interface rather than written as macros, and anything that is not a
predefined action can still run as a macro or script.

## Features

- Events for document changes, statuses, active effects, combat, tokens, and
  the world
- Conditions that compare against a value, a roll expression, or a pattern
- Actions for effects, documents, chat, combat, sounds, notifications, and delays
- Macro and script actions for anything not covered
- Import and export triggers as JSON
- Comes with pre-built trigger examples, including a set for D&D 5e
- Includes an API for other modules to add their own events and actions
- Events and actions built for D&D 5e, which show up only in a D&D 5e world
- Adds a button to the Settings sidebar that opens the trigger list

## Quick Start

1. Open **Configure Triggers** from the module settings
1. Click **Load Examples** at the bottom and pick which sets to add
1. Enable one that looks close to what you want, then edit it in place

The [Examples](./examples) page lists what each of them does.

![The Triggers window with the basic examples loaded](./img/triggers-config.png)

For example, turn on the trigger that announces a pause, then pause the game:

![Turning on a trigger and seeing it run](./img/pause-trigger.gif)

## Advanced Usage

If you are a regular user, see the [User Guide](./user-guide) for more details
on all the features provided, and [Examples](./examples) for the triggers that
come with the module.

If you are a developer or want to learn how to use the API, check out the
[Developer Guide](./developer-guide).

## Required Modules

- [Lib: DFreds Migrations](https://foundryvtt.com/packages/lib-dfreds-migrations)
  by DFreds - A library that makes it easy to handle data migrations

## Helpful Modules

While not strictly required, the functionalities provided by these modules
drastically improve the usage of this module.

- [Lib: DFreds UI Extender](https://foundryvtt.com/packages/lib-dfreds-ui-extender)
  by DFreds - Adds a **Configure Triggers** button to the Settings sidebar so
  you can open the trigger list without going through the module settings.
- [DFreds Convenient Effects](https://foundryvtt.com/packages/dfreds-convenient-effects)
  by DFreds - Adds its own actions for adding, removing, and toggling a
  convenient effect by name, which handles nested and dynamic effects rather
  than copying an effect directly. They appear under Effects in the action
  picker when the module is active.
