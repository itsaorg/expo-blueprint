---
"@itsaorg/expo-blueprint": patch
---

📱 Every release is opened on Android and iOS first, and headings read correctly with VoiceOver

- [What changed](#what-changed)
- [How it works](#how-it-works)

#### What changed

- Before a release, CI builds an app from each template, opens it on an Android emulator and an iOS simulator, and uses its screens.
- In the `tabs` template, VoiceOver on iOS now reads the headings on the Explore screen without the name of the arrow icon.

#### How it works

```mermaid
flowchart LR
    I["init: tabs and blank"] --> B["Release build"]
    B --> A["Android emulator"]
    B --> S["iOS simulator"]
    A --> M["Maestro uses the screens"]
    S --> M
```
