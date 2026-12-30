---
"@itsaorg/expo-blueprint": minor
---

🧰 New apps use `vk` instead of a hundred copied scripts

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
