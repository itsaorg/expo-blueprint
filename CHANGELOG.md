# @itsaorg/expo-blueprint

## 0.1.0

### Minor Changes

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
