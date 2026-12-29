// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/** Jest runs the React Native component tests. Vitest runs everything else. */
export default {
  rootDir: "..",
  preset: "jest-expo",
  // Runs Reanimated and Worklets without their native parts.
  resolver: "react-native-reanimated/jest/resolver.js",
  testMatch: ["<rootDir>/tests/app/**/*.test.tsx"],
  moduleNameMapper: {
    "\\.css$": "<rootDir>/configs/jest-css.js",
    "^@/assets/(.*)$": "<rootDir>/assets/$1",
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};
