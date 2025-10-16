import type { BlogEntry } from "../types/models";

/**
 * Entfernt sehr simpel alle HTML-Tags aus einem String.
 */
export function stripHtml(html: string): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ");
}

/**
 * Normalisiert einen String für vergleichbare Suche:
 */
export function normalize(s: string): string {
  if (!s) return "";
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

/**
 * Prüft, ob needle (Suchbegriff) im haystack (zu durchsuchender Text) vorkommt.
 */
export function matches(textToSearch: string, searchTerm: string): boolean {
  const normalizedText = normalize(textToSearch);
  const normalizedSearch = normalize(searchTerm);
  if (!normalizedSearch) return true; // leere Suche matcht alles
  return normalizedText.includes(normalizedSearch);
}

/**
 * Baut einen durchsuchbaren Text (textToSearch) aus einem Blogpost.
 */
export function toSearchText(entry: BlogEntry): string {
  const combinedTextParts = [
    entry.title ?? "",
    entry.author ?? "",
    entry.teaser ?? "",
    stripHtml(entry.content ?? ""), // Inhalt ohne HTML
  ];
  return combinedTextParts.join(" ");
}
