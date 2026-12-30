---
"@itsaorg/expo-blueprint": patch
---

🐛 Dependabot leaves the packages that Expo pins alone

- [What changed](#what-changed)
- [How it works](#how-it-works)

#### What changed

- New apps get no Dependabot pull requests for React Native, React and Expo package versions that the SDK does not support. Security updates still arrive.
- `package.json` uses the exact versions that Expo asks for, so `npm run npm:deps:update` does not move them.
- The release gate reads the same rules as Dependabot.

#### How it works

```mermaid
flowchart LR
    N["New version on npm"] --> Q{"Pinned by Expo?"}
    Q -->|yes| E["npm run expo:install -- --fix"]
    Q -->|no| D["Dependabot pull request"]
```
