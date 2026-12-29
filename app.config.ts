// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Expo app config. The static settings live in `app.json`; this file adds the
 * app's name, slug, link scheme and store identifiers from `package.json`.
 * A value set in `app.json` always wins.
 */

import type { ConfigContext, ExpoConfig } from "expo/config";
import appJson from "./app.json";
import packageJson from "./package.json";

/** Java keywords, which Android does not allow in an application id. */
const JAVA_KEYWORDS = new Set(
  (
    "abstract assert boolean break byte case catch char class const continue default do double " +
    "else enum extends false final finally float for goto if implements import instanceof int " +
    "interface long native new null package private protected public return short static strictfp " +
    "super switch synchronized this throw throws transient true try void volatile while"
  ).split(" "),
);

/** What an app is called, and how the stores and links identify it. */
export interface AppIdentity {
  name: string;
  slug: string;
  scheme: string;
  bundleId: string;
}

/**
 * Makes one part of a store identifier: lowercase letters and digits that start with a letter.
 *
 * @param text - Any name.
 * @returns A part that both iOS and Android accept.
 */
function idPart(text: string): string {
  const part = text.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return /^[a-z]/.test(part) && !JAVA_KEYWORDS.has(part) ? part : `app${part}`;
}

/**
 * Works out the app's identity from its package name and GitHub repository.
 *
 * @param packageName - For example `@acme/field-notes`.
 * @param repositoryUrl - For example `git+https://github.com/acme/field-notes.git`.
 * @returns For example `{ name: "Field Notes", slug: "field-notes", scheme: "fieldnotes", bundleId: "com.acme.fieldnotes" }`.
 */
export function appIdentity(packageName: string, repositoryUrl: string): AppIdentity {
  const bareName = packageName.replace(/^@[^/]+\//, "");
  const words = bareName.split(/[^a-zA-Z0-9]+/).filter((word) => word !== "");
  const owner = /github\.com[/:]([^/]+)\//.exec(repositoryUrl)?.[1] ?? "example";
  const scheme = idPart(bareName);
  return {
    name: words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
    slug: words.join("-").toLowerCase(),
    scheme,
    bundleId: `com.${idPart(owner)}.${scheme}`,
  };
}

/**
 * Completes the settings from `app.json` with the identity.
 *
 * @param context - What Expo read from `app.json`. Expo fills in a name and slug of its own there,
 *   so those two are read from the file itself.
 * @returns The final app config.
 */
export default function appConfig({ config }: Pick<ConfigContext, "config">): ExpoConfig {
  const identity = appIdentity(packageJson.name, packageJson.repository.url);
  const written = appJson.expo as { name?: string; slug?: string };
  return {
    ...config,
    name: written.name ?? identity.name,
    slug: written.slug ?? identity.slug,
    scheme: config.scheme ?? identity.scheme,
    ios: { bundleIdentifier: identity.bundleId, ...config.ios },
    android: { package: identity.bundleId, ...config.android },
  };
}
