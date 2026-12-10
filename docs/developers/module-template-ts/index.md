---
sidebar_position: 3
tags:
  - developer
  - template
---

# Module Template TS

<img src="https://img.shields.io/badge/Free-00aa00?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Any%20System-00aaaa?style=for-the-badge"/>
<a target="_blank" href="https://github.com/DFreds/dfreds-module-template-ts"><img src="https://img.shields.io/badge/Use%20Template-2e2e2e?style=for-the-badge"/></a>
<br />
<a target="_blank" href="https://github.com/DFreds/dfreds-module-template-ts"><img src="https://img.shields.io/github/v/release/DFreds/dfreds-module-template-ts?style=for-the-badge&label=Version"/></a>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgithub.com%2FDFreds%2Fdfreds-module-template-ts%2Freleases%2Flatest%2Fdownload%2Fmodule.json&query=%24.compatibility.verified&style=for-the-badge&logo=foundryvirtualtabletop&label=Foundry%20Version&color=%23fe6a1f"/>
<br/>
<br/>

A Foundry VTT module template built with TypeScript and Vite.

## Overview

Module Template TS is a GitHub template repository for starting a Foundry module
written in TypeScript. The build, type definitions, linting, and release workflow
are already set up. Builds run through Vite, Foundry types come from an npm
package, and the module is symlinked into a Foundry data folder for development.

This is a template, so it cannot be installed as a module. Create a repository from
it on GitHub and run the rename script to get started.

## Features

- Foundry type definitions from [@dfreds/foundry-types](https://www.npmjs.com/package/@dfreds/foundry-types), installed as a standard dependency
- Symlink integration so source files stay outside the Foundry data folder
- [nvm](https://github.com/nvm-sh/nvm) and npm for Node and package management
- [Vite](https://vite.dev/) for builds and dev serving
- Commands to pack compendiums from JSON in git and unpack Foundry edits back to JSON
- Commands to build for production, staging, or development
- Commands to configure and launch different versions of Foundry VTT
- Scripts to rename the module and run ESLint and Prettier
- GitHub Actions workflows for creating releases, optionally posting updates to Discord, and optionally publishing releases to Foundry

## Getting Started

1. Click **Use this template** on GitHub to create a new repository. Set the repository name to match your module ID, because the folder name must match the ID when linked to Foundry.
   - Example:
     - Owner: `DFreds`
     - Repository name: `dfreds-new-module`
1. Clone the repository outside the Foundry data path
1. Copy `foundryconfig.example.json` to `foundryconfig.json`
1. Update the `dataPath` and `fvtt` paths in `foundryconfig.json`:
   ```json
   {
       "dataPath": "C:\\Users\\DFreds\\AppData\\Local\\FoundryVTT\\Data",
       "fvtt": {
           "13": "C:\\src\\foundry-versions\\FoundryVTT-13.351",
           "14": "C:\\src\\foundry-versions\\FoundryVTT-14.370"
       }
   }
   ```
1. Install [nvm](https://github.com/nvm-sh/nvm) if it is not already installed
1. Run `nvm use` (or `nvm install <version>` followed by `nvm use`)
   - Keeps the Node version consistent across environments
   - On Windows, `nvm use` does not read `.nvmrc` automatically; run `nvm use $(cat .nvmrc)` or `nvm use $(Get-Content .nvmrc)`
1. Run `npm ci` to install dependencies from `package-lock.json`
1. Run `npm run rename-module` to replace `dfreds-module-template-ts`, `DFreds Module Template TS`, and the template description with your module's values
1. Run `npm run lint:fix` to format files and fix lint issues (optional)
1. Run `npm run stage` to build into `/dist` while keeping the lock file
1. Run `npm run link` to symlink `/dist` into the Foundry data path set in `foundryconfig.json`

:::info
Code from third-party dependencies is bundled into `vendor.mjs`. If the module has no
third-party dependencies, the build creates an empty `vendor.mjs` instead, so you
can leave it in `module.json`.
:::

## Optional Build Steps

The module template includes a `publish.yml` workflow that posts release notes
to a Discord channel and uploads the release to Foundry.

If you do not want to use either step, delete `.github/workflows/publish.yml`.
To use only one, remove the unused job from `publish.yml`.

### Publish to Discord

To use the Publish to Discord workflow, add a repository secret named
`DISCORD_WEBHOOK_URL` pointing to your webhook, and update the message content
and release username as needed.

- To mention a Discord role, use `"<@&{role_id}>"` in the content.

### Publish to Foundry

To use the Publish to Foundry workflow, add a repository secret named
`PACKAGE_TOKEN`. Find this token on your module's edit page on foundryvtt.com;
each module has its own token.

:::warning
Unless you host the release zip yourself, you cannot use the Publish to Foundry
workflow for premium modules hosted on Foundry's servers (such as
`https://r2.foundryvtt.com`).
:::

## Commands

All commands can be found in the `package.json` file. The main ones are described below.

### `npm run build`

Runs the module in "production" mode, which minifies the module and deletes the
lock file.

### `npm run stage`

Runs the module in "stage" mode, which minifies the module but does not delete
the lock file. Mostly useful to run before changing which module you're working
on.

### `npm run dev`

Runs the module in "development" mode, which lets you debug TypeScript in the
console.

### `npm run watch`

Runs the module in "development" mode and rebuilds files on change.

:::info
You still need to refresh Foundry to see the changes (Esc -> Reload).
:::

:::warning
Changes to files in the `static` folder require restarting `npm run watch`; they
are not copied on save.
:::

### `npm run hot`

Starts a development server on `localhost:30001` that sits in front of Foundry.
Open Foundry at `localhost:30001` instead of its usual port. Foundry must
already be running, and the module must have been built and linked once.

Changes show up without rebuilding:

- Style changes apply right away, without a reload
- Changes to `lang/en.json` and `.hbs` templates apply right away, and open
  windows redraw
- TypeScript changes reload the page

### `npm run foundry`

Prompts you to start a Node version of Foundry configured in
`foundryconfig.json`, then open `localhost:{configured-port}` (usually
`localhost:30000`).

### `npm run lint:fix`

Fixes lint and formatting issues before committing. You can also install the
ESLint, EditorConfig, Prettier, and Prettier ESLint extensions in VS Code to
format on save.

## Foundry Types

Foundry's own types come from the
[@dfreds/foundry-types](https://www.npmjs.com/package/@dfreds/foundry-types)
package, which `npm ci` installs along with everything else. There is nothing to
copy or update by hand.

The version number is the Foundry version it describes, so `14.365.0` is for
Foundry 14.365. To move to a newer Foundry release, change the version in
`package.json` and run `npm install`.

Two things in the template connect it up, and you should not need to touch
either:

- `tsconfig.json` points `@client/*` and `@common/*` at the installed package
- `src/ts/module.ts` starts with a line that loads the global names such as
  `game` and `Hooks`

:::warning
The definitions are maintained by hand, so a new Foundry release can arrive
before they catch up. If something is missing or wrong, add it to a `.d.ts` file
in your own module and TypeScript will merge it with what the package provides.
Reporting it on the
[package repository](https://github.com/DFreds/dfreds-foundry-types) gets it
fixed for everyone.
:::

## Static Files

Assets, fonts, language files, templates, and `module.json` can be organized in `/static` in any way you see fit. When built, static files and folders are copied directly into `/dist`. Compendium packs do not go here; see [Compendium Packs](#compendium-packs).

## Compendium Packs

Compendium content is built inside Foundry, then saved to git as JSON files in
`src/packs`. Foundry reads the packs from `dist/packs`, which is not in git.

To create or change a pack:

1. Add the pack to `packs` in `static/module.json`, with a `path` like
   `packs/my-pack`. Then run `npm run stage` (or `dev` or `watch`).
1. Run `npm run pack` to build `dist/packs` from the JSON in `src/packs`. For a
   new pack there is nothing to build yet, so this does nothing.
1. In Foundry, unlock the pack, make your changes, and close the world.
1. Run `npm run unpack` to write the changes back to `src/packs`, then commit
   them.

### `npm run pack`

Builds each pack in `module.json` from `src/packs` into `dist/packs`. If a pack
already exists in `dist/packs`, it asks before replacing it, since that would
lose any changes made in Foundry that were not unpacked. The release workflow
runs this after the build.

### `npm run unpack`

Writes each pack in `dist/packs` back to JSON in `src/packs`. Documents deleted
in Foundry are removed. Files whose only change is a timestamp are left alone,
so they do not show up in git.

:::warning
Foundry locks a pack while the world using it is open. Close the world before
running `npm run pack` or `npm run unpack`.
:::

:::info
`npm run clean` and the build commands keep `dist/packs`, so rebuilding does
not lose changes made in Foundry.
:::

## Updating Node

After updating to a new Node version, run `node -v > .nvmrc`.

## Releasing a New Module Version

- Create a tag with the format `major.minor.patch` or `vMajor.Minor.Patch` (for example, `1.0.0` or `v1.0.0`)
- Push the tag to `origin`
- Once the release workflow finishes, open the new draft release under **Releases**
- Edit the draft release notes and click **Publish**

## References

- [Foundry VTT Module Development Guide](https://foundryvtt.com/article/module-development/)
- [Foundry VTT Community Wiki: Vite](https://foundryvtt.wiki/en/development/guides/vite)
- [Intro to Foundry Module Development](https://bringingfire.com/blog/intro-to-foundry-module-development)
