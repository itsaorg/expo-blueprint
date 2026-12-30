// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Reads the npm `ignore` rules in `.github/dependabot.yml`, so that the
 * release gate agrees with Dependabot about which updates count.
 *
 * @module npm-deps-dependabot-ignore
 */

/** @typedef {"major" | "minor" | "patch"} Level */
/** @typedef {{ name: string, levels: Set<Level> }} IgnoreRule */

/** @type {Level[]} */
const LEVELS = ["major", "minor", "patch"];

/**
 * Reads the ignore rules. A rule without `update-types` covers every level.
 *
 * @param {string} text - The content of `dependabot.yml`.
 * @returns {IgnoreRule[]} One rule for each `dependency-name`.
 */
export function readIgnoreRules(text) {
  /** @type {IgnoreRule[]} */
  const rules = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/(^|\s)#.*$/, "");
    const name = line.match(/^\s*-\s*dependency-name:\s*["']?([^"'\s]+)["']?/);
    if (name) {
      rules.push({ name: name[1], levels: new Set() });
      continue;
    }
    for (const [, level] of line.matchAll(/version-update:semver-(major|minor|patch)/g)) {
      rules.at(-1)?.levels.add(/** @type {Level} */ (level));
    }
  }
  for (const rule of rules) {
    if (rule.levels.size === 0) {
      rule.levels = new Set(LEVELS);
    }
  }
  return rules;
}

/**
 * Names the part of the version that changes between two versions.
 *
 * @param {string} from - The installed version.
 * @param {string} to - The newer version.
 * @returns {Level | null} The level, or `null` when both have the same numbers.
 */
export function updateLevel(from, to) {
  const [a, b] = [from, to].map((version) => version.split(/[-+]/)[0].split("."));
  const at = LEVELS.findIndex((_, index) => a[index] !== b[index]);
  return at === -1 ? null : LEVELS[at];
}

/**
 * Tells whether a rule ignores this update. `*` in a rule matches any text.
 *
 * @param {IgnoreRule[]} rules - The rules from {@link readIgnoreRules}.
 * @param {string} name - The package name.
 * @param {Level} level - The level of the update.
 * @returns {boolean} True when Dependabot opens no pull request for it.
 */
export function isIgnored(rules, name, level) {
  return rules.some((rule) => {
    const parts = rule.name.split("*").map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"));
    return rule.levels.has(level) && new RegExp(`^${parts.join(".*")}$`).test(name);
  });
}

/**
 * Tells whether Dependabot would open a pull request for a package.
 *
 * @param {IgnoreRule[]} rules - The rules from {@link readIgnoreRules}.
 * @param {string} name - The package name.
 * @param {{ current?: string, wanted: string, latest: string }} info - A row of `npm outdated --json`.
 * @returns {boolean} True when an update is not ignored, or the package is not installed.
 */
export function needsUpdate(rules, name, info) {
  const { current } = info;
  if (!current) {
    return true;
  }
  return [info.wanted, info.latest].some((version) => {
    if (version === current) {
      return false;
    }
    const level = updateLevel(current, version);
    return level === null || !isIgnored(rules, name, level);
  });
}
