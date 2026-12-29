// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import appConfig, { appIdentity } from "../../app.config";

const REPO = "git+https://github.com/acme/field-notes.git";

describe("appIdentity", () => {
  it("names the app after its package and owner", () => {
    expect(appIdentity("@acme/field-notes", REPO)).toEqual({
      name: "Field Notes",
      slug: "field-notes",
      scheme: "fieldnotes",
      bundleId: "com.acme.fieldnotes",
    });
  });

  it("keeps identifiers valid for names that start with a digit or are Java keywords", () => {
    expect(appIdentity("2048", REPO).bundleId).toBe("com.acme.app2048");
    expect(appIdentity("switch", "git+https://github.com/3d-lab/switch.git").bundleId).toBe(
      "com.app3dlab.appswitch",
    );
  });

  it("falls back to an example owner without a GitHub repository", () => {
    expect(appIdentity("notes", "https://example.com/notes").bundleId).toBe("com.example.notes");
  });
});

describe("app config", () => {
  it("adds a name, a link scheme and matching store identifiers", () => {
    const config = appConfig({
      config: { name: "from Expo", slug: "from-expo", icon: "./icon.png" },
    });
    expect(config.name).not.toBe("from Expo");
    expect(config.scheme).toMatch(/^[a-z][a-z0-9]*$/);
    expect(config.ios?.bundleIdentifier).toBe(config.android?.package);
    expect(config.icon).toBe("./icon.png");
  });

  it("keeps identifiers that app.json sets", () => {
    const config = appConfig({
      config: {
        scheme: "notes",
        ios: { bundleIdentifier: "com.acme.notes", supportsTablet: true },
        android: { package: "com.acme.notes.android" },
      },
    });
    expect(config.scheme).toBe("notes");
    expect(config.ios).toEqual({ bundleIdentifier: "com.acme.notes", supportsTablet: true });
    expect(config.android?.package).toBe("com.acme.notes.android");
  });
});
