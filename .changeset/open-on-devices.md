---
"@itsaorg/expo-blueprint": patch
---

📱 Every release is opened on Android and iOS first

- [✨ Added](#-added)
- [🐛 Fixed](#-fixed)
- [🔁 How it works](#-how-it-works)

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
