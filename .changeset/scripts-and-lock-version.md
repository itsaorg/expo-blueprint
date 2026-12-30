---
"@itsaorg/expo-blueprint": patch
---

🧹 New apps list only the scripts they can run

- [🐛 Fixed](#-fixed)
- [📌 Good to know](#-good-to-know)

#### 🐛 Fixed

- 🧹 New apps no longer list `blueprint:verify`, a script of this repository whose file they do not get.
- 🔒 `npm run changeset:version` puts the new version in `package-lock.json` too, so it always equals the one in `package.json`.

#### 📌 Good to know

- 🧪 In this repository, check the templates with `node .devenv/tools/blueprint/verify.mjs`.
