// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { pickSimulator } from "../../../.devenv/tools/blueprint/lib/device.mjs";
import { appIdentity } from "../../../app.config";

const read = (file: string) => readFileSync(new URL(`../../../${file}`, import.meta.url), "utf8");

describe.each([
  ["tabs", ["src/app/index.tsx", "src/app/explore.tsx", "src/components/app-tabs.tsx"]],
  ["blank", [".blueprint/template/blank/src/app/index.tsx"]],
])("the %s device flow", (template, screens) => {
  const flow = read(`.devenv/tools/blueprint/flows/${template}.yaml`);

  it("opens the app that blueprint:verify creates", () => {
    const { bundleId } = appIdentity("@acme/field-notes", "https://github.com/acme/field-notes");
    expect(flow).toContain(`appId: ${bundleId}\n`);
  });

  it("looks for texts that are on the screens", () => {
    const source = screens.map(read).join("\n");
    const texts = [...flow.matchAll(/(?:visible|tapOn): "(.+)"/g)].map(([, text]) =>
      (text ?? "").replaceAll("\\\\", "\\"),
    );
    expect(texts.length).toBeGreaterThan(0);
    for (const text of texts) {
      expect(source).toMatch(new RegExp(text));
    }
  });
});

describe("pickSimulator", () => {
  const phone = (name: string) => ({ name, udid: `id of ${name}` });

  it("takes an iPhone from the newest iOS", () => {
    const picked = pickSimulator({
      "com.apple.CoreSimulator.SimRuntime.iOS-9-3": [phone("iPhone 6")],
      "com.apple.CoreSimulator.SimRuntime.iOS-26-5": [phone("iPad Air"), phone("iPhone 17")],
      "com.apple.CoreSimulator.SimRuntime.watchOS-27-0": [phone("Apple Watch")],
    });
    expect(picked.name).toBe("iPhone 17");
  });

  it("says when there is no iPhone", () => {
    expect(() => pickSimulator({})).toThrow(/no iPhone/);
  });
});
