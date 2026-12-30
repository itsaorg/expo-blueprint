<!--
 Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 SPDX-License-Identifier: Apache-2.0
-->

# 📱 Expo Blueprint (`@itsaorg/expo-blueprint`)

[![CI](https://github.com/itsaorg/expo-blueprint/actions/workflows/ci.yml/badge.svg)](https://github.com/itsaorg/expo-blueprint/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@itsaorg/expo-blueprint.svg)](https://www.npmjs.com/package/@itsaorg/expo-blueprint)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-26-brightgreen.svg)](https://nodejs.org/)

Start an app for iOS, Android and web with one command. It follows Expo's own `create-expo-app` template for SDK 58 (Expo Router, TypeScript, native tabs, light and dark themes) and adds EAS build profiles, component tests and the full [`@itsaorg/ts-blueprint`](https://github.com/itsaorg/ts-blueprint) toolchain: ESLint, Prettier, Vitest, Husky, Changesets, CI, and Git Flow with [`vk`](https://github.com/itsaorg/vishwakarma).

## 🗂️ Table Of Contents

- [📱 Expo Blueprint (`@itsaorg/expo-blueprint`)](#-expo-blueprint-itsaorgexpo-blueprint)
  - [🗂️ Table Of Contents](#️-table-of-contents)
  - [📋 Requirements](#-requirements)
  - [🚀 Quick start](#-quick-start)
  - [🧭 Templates](#-templates)
  - [🧰 Init CLI options](#-init-cli-options)
  - [🧱 What your app has](#-what-your-app-has)
  - [🪪 Name and store identifiers](#-name-and-store-identifiers)
  - [⌨️ Everyday commands](#️-everyday-commands)
  - [🏪 Building for the stores](#-building-for-the-stores)
  - [🤝 Contributing](#-contributing)
  - [📄 License](#-license)

## 📋 Requirements

- Node.js 26 and npm
- Git
- A phone with [Expo Go](https://expo.dev/go), an Android emulator or an iOS simulator. The web version needs only a browser.
- Git Flow AVH, if you want the branch commands (`vk gf:*`)

`vk` comes with the project, so there is nothing else to install.

## 🚀 Quick start

```bash
npx @itsaorg/expo-blueprint init my-app
cd my-app
npm start
```

The CLI asks for the package name, description, author, GitHub repository and template. Press Enter to accept each default. It then copies the template, creates a git repository with `main` and `develop`, and runs `npm run setup`, which installs everything and runs the full check.

`npm start` shows a QR code for your phone. Press `a` for Android, `i` for iOS or `w` for the web.

## 🧭 Templates

| Template         | What you get                                                                    |
| :--------------- | :------------------------------------------------------------------------------ |
| `tabs` (default) | Two screens with the platform's own tab bar, and a matching tab bar on the web. |
| `blank`          | One empty screen in a stack.                                                    |

```bash
npx @itsaorg/expo-blueprint init my-app --template blank
```

## 🧰 Init CLI options

| Option                          | What it does                                             |
| :------------------------------ | :------------------------------------------------------- |
| `--template <tabs\|blank>`      | Picks the template (default `tabs`).                     |
| `-y`, `--yes`                   | Takes every default and asks nothing.                    |
| `--name`, `--description`       | Sets the package name and description.                   |
| `--author`, `--repo <o/r>`      | Sets the author and the GitHub repository.               |
| `--dry-run`                     | Shows what it would do and writes nothing.               |
| `--force`                       | Replaces files that differ from the blueprint.           |
| `--no-git`, `--no-install`      | Skips the git repository or `npm run setup`.             |
| `--ref <tag>`, `--source <dir>` | Uses another tag, or a local copy of the blueprint.      |
| `-h`, `--help`                  | Lists every option. `-v`, `--version` shows the version. |

You can run it again in the same folder. It skips files that already match and keeps files you changed, unless you pass `--force`.

## 🧱 What your app has

| Path                            | What it is                                                               |
| :------------------------------ | :----------------------------------------------------------------------- |
| `src/app/`                      | The screens. Each file is a route.                                       |
| `src/components/`, `src/hooks/` | Themed text and views, the tab bar and the color scheme hooks.           |
| `src/constants/theme.ts`        | Colors, fonts and spacing.                                               |
| `assets/images/`                | The app icon, splash image and tab icons. Replace them with yours.       |
| `app.json`                      | The app's settings.                                                      |
| `app.config.ts`                 | Adds the app's name and identifiers from `package.json`.                 |
| `eas.json`                      | The `development`, `preview` and `production` build profiles.            |
| `tests/app/`                    | Component tests: Jest with `jest-expo` and React Native Testing Library. |
| `tests/unit/`                   | Tests for plain TypeScript, with Vitest.                                 |
| `.vishwakarma/vk.json`          | The config of `vk`: what `check` and the git hooks run.                  |
| `scripts/`                      | The few scripts that `vk` does not have.                                 |

Files ending in `.web.ts` or `.web.tsx` replace their neighbor in the web build.

## 🪪 Name and store identifiers

`app.config.ts` works these out from `package.json`. For the package `@acme/field-notes` in the repository `acme/field-notes`:

| Setting                                | Value                 |
| :------------------------------------- | :-------------------- |
| Display name                           | `Field Notes`         |
| Slug                                   | `field-notes`         |
| Link scheme                            | `fieldnotes://`       |
| iOS bundle identifier, Android package | `com.acme.fieldnotes` |

To choose your own, set `name`, `slug`, `scheme`, `ios.bundleIdentifier` or `android.package` in `app.json`. A value there always wins.

> [!IMPORTANT]
> A store identifier can't change after the first release. Set `ios.bundleIdentifier` and `android.package` in `app.json` before you publish, so that renaming the package later does not change them.

## ⌨️ Everyday commands

| Command                                       | What it does                                                          |
| :-------------------------------------------- | :-------------------------------------------------------------------- |
| `npm start`                                   | Starts the dev server. `npm run android`, `ios` and `web` open one.   |
| `npm run check`                               | Runs types, format, lint, layout, both test suites and all bundles.   |
| `npm run jest:run`, `npm run vitest:run`      | Runs the component tests or the unit tests.                           |
| `npm run build -- --platform web`             | Bundles the web app into `dist/`. Without a platform, it bundles all. |
| `npm run expo:serve`                          | Serves the web build from `dist/`.                                    |
| `npm run expo:install -- expo-camera`         | Adds a package at the version this SDK supports.                      |
| `npm run expo:doctor`                         | Looks for known problems, such as mismatched versions.                |
| `npm run expo:prebuild`                       | Generates the native `ios/` and `android/` folders. Git ignores both. |
| `npm run vk -- gf:feature:start 12-add-login` | Starts a feature branch for issue 12.                                 |
| `npm run vk -- doctor`                        | Checks your machine, with a fix for each problem.                     |

`vk` also handles changesets, pull requests and releases; `npm run vk -- --help` lists it all. For a plain `vk`, install it once with `npm install --global @itsaorg/vishwakarma`: it hands over to the version your app pins.

The web build uses Expo Router's `server` output, as Expo's template does, so it needs a Node.js or EAS host. For plain static files, set `web.output` to `"static"` in `app.json`.

## 🏪 Building for the stores

Builds run on Expo's cloud service, [EAS](https://docs.expo.dev/build/introduction/), and need a free Expo account.

```bash
npm run eas -- login
npm run eas -- init
npm run eas -- build --profile preview --platform android
npm run eas -- submit --platform ios
```

`eas init` prints a project id. Because the config is dynamic, add it to `app.json` yourself, under `expo.extra.eas.projectId`.

| Profile       | Use it for                                                                                   |
| :------------ | :------------------------------------------------------------------------------------------- |
| `development` | A debug build with your native modules. Run `npm run expo:install -- expo-dev-client` first. |
| `preview`     | A build to share with testers.                                                               |
| `production`  | A store build. EAS raises the build number each time.                                        |

## 🤝 Contributing

See [CONTRIBUTING.md](https://github.com/itsaorg/expo-blueprint/blob/main/.github/CONTRIBUTING.md). `node scripts/blueprint/verify.mjs` creates an app from each template and runs its full check. CI also opens both apps on an Android emulator, and on an iOS simulator before a release.

## 📄 License

[Apache-2.0](LICENSE). The app's structure and images come from Expo's default template, under the MIT license in [NOTICE](NOTICE).
