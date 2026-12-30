---
"@itsaorg/expo-blueprint": patch
---

🐛 Dependabot leaves the packages that Expo pins alone

- [🔧 Changed](#-changed)
- [🐛 Fixed](#-fixed)
- [📌 Good to know](#-good-to-know)
- [🔁 How it works](#-how-it-works)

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
