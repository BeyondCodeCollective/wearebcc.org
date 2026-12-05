import es from "./es.json";

/**
 * Sign-up forms post the words of the choice the person picked ("build with AI"). On the Spanish
 * site those are Spanish, so the server maps them back to the English the team's lists and
 * reports already use. A choice with no Spanish entry (or one that is already English) is kept as it came.
 */
const toEnglish = new Map<string, string>();
for (const [english, spanish] of Object.entries(es as Record<string, string>)) {
  if (!toEnglish.has(spanish)) toEnglish.set(spanish, english);
}

export function englishChoice<T extends string | undefined>(value: T): T | string {
  if (typeof value !== "string") return value;
  return toEnglish.get(value.trim()) ?? value;
}
