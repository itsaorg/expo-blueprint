// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { type Href, Link } from "expo-router";
import { openBrowserAsync } from "expo-web-browser";

import { ThemedText } from "@/components/themed-text";

interface ExternalLinkProps {
  href: Href & string;
  children: string;
}

/** A web link: a new browser tab on the web, an in-app browser on iOS and Android. */
export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      onPress={(event) => {
        if (process.env.EXPO_OS !== "web") {
          event.preventDefault();
          void openBrowserAsync(href);
        }
      }}
    >
      <ThemedText type="link">{children}</ThemedText>
    </Link>
  );
}
