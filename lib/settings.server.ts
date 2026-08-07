import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/**
 * Read all site_settings key/value rows as a plain map, request-cached so the
 * footer (and any other public consumer) shares a single query. Never throws —
 * falls back to an empty map, letting callers apply their own defaults.
 */
export const getPublicSettings = cache(
  async (): Promise<Record<string, string>> => {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("site_settings")
        .select("key, value");
      if (error || !data) return {};
      const out: Record<string, string> = {};
      for (const row of data) out[row.key] = row.value;
      return out;
    } catch {
      return {};
    }
  }
);

export type FooterQuickLink = { label: string; href: string };

/** Parse a JSON-encoded list of {label, href} links, falling back to a default. */
export function parseLinks(
  value: string | undefined,
  fallback: FooterQuickLink[]
): FooterQuickLink[] {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (l) => l && typeof l.label === "string" && typeof l.href === "string"
      )
    ) {
      return parsed as FooterQuickLink[];
    }
    return fallback;
  } catch {
    return fallback;
  }
}
