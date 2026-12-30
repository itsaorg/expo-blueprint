// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("../../..", import.meta.url));

/** Runs this repo's init CLI and returns what it printed. */
function init(...args: string[]): string {
  return execFileSync(process.execPath, [path.join(root, "cli", "main.js"), "init", ...args], {
    encoding: "utf8",
  });
}

describe.each(["tabs", "blank"])("init --template %s", (template) => {
  let folder = "";
  let app = "";
  const has = (file: string) => existsSync(path.join(app, file));
  const read = (file: string) => readFileSync(path.join(app, file), "utf8");

  beforeAll(() => {
    folder = mkdtempSync(path.join(tmpdir(), "expo-blueprint-test-"));
    app = path.join(folder, "field-notes");
    init(
      app,
      ...["--yes", "--no-git", "--no-install", "--source", root, "--template", template],
      ...["--name", "@acme/field-notes", "--repo", "acme/field-notes"],
    );
  });

  afterAll(() => {
    rmSync(folder, { recursive: true, force: true });
  });

  it("makes a private app with its own identity", () => {
    const pkg = JSON.parse(read("package.json")) as Record<string, unknown>;
    expect(pkg).toMatchObject({
      name: "@acme/field-notes",
      version: "0.0.0",
      private: true,
      main: "expo-router/entry",
    });
    expect(pkg).not.toHaveProperty("bin");
    expect(pkg).not.toHaveProperty("blueprint");
    expect(pkg).not.toHaveProperty("publishConfig");
  });

  it("copies the app and leaves the template's own files behind", () => {
    for (const file of ["app.config.ts", "eas.json", "src/app/_layout.tsx", "src/app/index.tsx"]) {
      expect(has(file), file).toBe(true);
    }
    for (const file of [
      ".blueprint",
      ".devenv",
      "scripts/blueprint",
      ".github/workflows/android.yml",
      ".github/workflows/blueprint.yml",
      ".github/workflows/ios.yml",
      "cli",
      "tests/unit/cli",
    ]) {
      expect(has(file), file).toBe(false);
    }
  });

  it("sets up vk under the app's own name", () => {
    expect(JSON.parse(read(".vishwakarma/vk.json"))).toMatchObject({ name: "field-notes" });
    expect(read(".husky/pre-commit")).toContain("vk hook run pre-commit");
  });

  it("lists only scripts whose file it has", () => {
    const { scripts } = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
    const files = Object.values(scripts).flatMap((script) => script.match(/\S+\.mjs\b/g) ?? []);
    expect(files.length).toBeGreaterThan(0);
    expect(files.filter((file) => !has(file))).toEqual([]);
  });

  it("has the screens of the chosen template", () => {
    const tabs = template === "tabs";
    expect(has("src/app/explore.tsx")).toBe(tabs);
    expect(has("src/components/app-tabs.tsx")).toBe(tabs);
    expect(has("assets/images/tabIcons")).toBe(tabs);
    expect(read("src/app/_layout.tsx")).toContain(tabs ? "<AppTabs />" : "<Stack ");
  });

  it("keeps edited files when it runs again", () => {
    const again = init(
      app,
      ...["--yes", "--dry-run", "--source", root, "--template", template],
      ...["--name", "@acme/field-notes", "--repo", "acme/field-notes"],
    );
    expect(again).toContain("0 would be created");
    expect(again).not.toContain("kept as you changed them");
  });
});

it("refuses an unknown template", () => {
  expect(() => init("nowhere", "--yes", "--dry-run", "--template", "drawer")).toThrow(
    /--template must be one of tabs, blank/,
  );
});
