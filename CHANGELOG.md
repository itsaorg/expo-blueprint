# @itsaorg/expo-blueprint

## 0.2.0

### ✨ Minor Changes

- 92c220c: 🧰 New apps use `vk` instead of a hundred copied scripts

  - [✨ Added](#-added)
  - [🔧 Changed](#-changed)
  - [🐛 Fixed](#-fixed)
  - [🗑️ Removed](#️-removed)
  - [📌 Good to know](#-good-to-know)
  - [🔁 How it works](#-how-it-works)

  #### ✨ Added
  - 🧰 `@itsaorg/vishwakarma` (`vk`) handles git, Git Flow, GitHub, npm and changesets. It comes with every new app.
  - 🗂️ `.vishwakarma/vk.json` says what `npm run check` and the git hooks run. `init` writes the app's name into it.
  - 🛡️ The hooks refuse a direct commit or push to `main` and `develop`.

  #### 🔧 Changed
  - ⌨️ `npm run gf:feature:start` is now `npm run vk -- gf:feature:start`. The same goes for the `git:*`, `gf:*`, `gh:*`, `npm:*` and `changeset:*` scripts.
  - 🏷️ `vitest:watch` is now `vitest`, `commitlint:lint` is `commitlint`, and `lint-staged:run` is `lint-staged`.
  - 🚀 The GitHub Release page shows the changelog text of its version.
  - 🐶 An install no longer signs in to GitHub or npm, and no longer syncs labels.

  #### 🐛 Fixed
  - 📁 `init --yes` without a folder creates `my-expo-project`, not `my-ts-lib`.

  #### 🗑️ Removed
  - 🧹 The `.devenv/` folder is gone. The few scripts that `vk` does not have are in `scripts/`.
  - 📚 `docify:typedoc` and `clean:docs` are gone. `typedoc:build` still writes `docs/`.

  #### 📌 Good to know
  - 📱 Apps you already made keep working. They change nothing until you do.

  #### 🔁 How it works

  ```mermaid
  flowchart LR
      P["📦 package.json and git hooks"] --> V["🧰 vk"]
      V --> C["🗂️ .vishwakarma/vk.json"]
      C --> T["✅ check, build, test"]
      V --> G["🌿 Git Flow, GitHub, npm"]
  ```

### 🩹 Patch Changes

- 03e3717: 🧹 New apps list only the scripts they can run

  - [🐛 Fixed](#-fixed-1)
  - [📌 Good to know](#-good-to-know-1)

  #### 🐛 Fixed
  - 🧹 New apps no longer list `blueprint:verify`, a script of this repository whose file they do not get.
  - 🔒 A release puts the new version in `package-lock.json` too, so it always equals the one in `package.json`.

  #### 📌 Good to know
  - 🧪 In this repository, check the templates with `node scripts/blueprint/verify.mjs`.

## 0.1.1

### 🩹 Patch Changes

- d876647: 🐛 Dependabot leaves the packages that Expo pins alone

  - [🔧 Changed](#-changed-1)
  - [🐛 Fixed](#-fixed-2)
  - [📌 Good to know](#-good-to-know-2)
  - [🔁 How it works](#-how-it-works-1)

  #### 🔧 Changed
  - 📌 `package.json` uses the exact versions that Expo asks for, so `npm run npm:deps:update` does not move them.
  - 🚦 The release gate reads the same rules as Dependabot.

  #### 🐛 Fixed
  - 🤖 New apps get no Dependabot pull requests for React, React Native and Expo package versions that the SDK does not support.

  #### 📌 Good to know
  - 🔒 Security updates still arrive.
  - ⬆️ Move the pinned packages with `npm run expo:install -- --fix`.

  #### 🔁 How it works

  ```mermaid
  flowchart LR
      N["📦 New version on npm"] --> Q{"Pinned by Expo?"}
      Q -->|yes| E["⬆️ npm run expo:install -- --fix"]
      Q -->|no| D["🤖 Dependabot pull request"]
  ```

- 2b09b56: 📱 Every release is opened on Android and iOS first

  - [✨ Added](#-added-1)
  - [🐛 Fixed](#-fixed-3)
  - [🔁 How it works](#-how-it-works-2)

  #### ✨ Added
  - 🤖 CI builds a new app from each template, opens it on an Android emulator and uses its screens, on every pull request.
  - 🍎 Before a release, it does the same on an iOS simulator.

  #### 🐛 Fixed
  - 🔊 In the `tabs` template, VoiceOver on iOS reads the headings on the Explore screen without the name of the arrow icon.

  #### 🔁 How it works

  ```mermaid
  flowchart LR
      I["🧬 init: tabs and blank"] --> B["🏗️ Release build"]
      B --> A["🤖 Android emulator"]
      B --> S["🍎 iOS simulator"]
      A --> M["👆 Maestro uses the screens"]
      S --> M
  ```

## 0.1.0

### ✨ Minor Changes

- b6990ca: 📱 First release of the Expo blueprint

  - [What is in it](#what-is-in-it)
  - [How it works](#how-it-works)
  - [What to know](#what-to-know)

  #### What is in it
  - `npx @itsaorg/expo-blueprint init my-app` creates an app for iOS, Android and web on Expo SDK 58.
  - Two templates: `tabs`, with the platform's own tab bar, and `blank`.
  - The display name, link scheme and store identifiers come from `package.json`.
  - EAS build profiles, component tests, unit tests and the ts-blueprint toolchain.

  #### How it works

  ```mermaid
  flowchart LR
      I["init my-app"] --> T["tabs or blank"]
      T --> P["Identity from package.json"]
      P --> G["git: main and develop"]
      G --> S["npm run setup"]
  ```

  #### What to know
  - It needs Node.js 26.
  - Set your store identifiers in `app.json` before the first store release.
