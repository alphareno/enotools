export type Separator = "-" | "_" | ".";

export interface SlugOptions {
  separator: Separator;
  lowercase: boolean;
  removeSpecial: boolean;
  removeNumbers: boolean;
  trimWhitespace: boolean;
  maxLength: number;
}

export function generateSlug(text: string, options: SlugOptions): string {
  let slug = text;
  const sep = options.separator === "." ? "\\." : options.separator;

  if (options.trimWhitespace) {
    slug = slug.trim();
  }

  if (options.lowercase) {
    slug = slug.toLowerCase();
  }

  if (options.removeSpecial) {
    slug = slug.replace(/[^\w\s-]/g, "");
  }

  if (options.removeNumbers) {
    slug = slug.replace(/\d+/g, "");
  }

  slug = slug
    .replace(/\s+/g, options.separator)
    .replace(new RegExp(`(?:${sep})+`, "g"), options.separator)
    .replace(new RegExp(`^${sep}|${sep}$`, "g"), "");

  if (options.maxLength > 0) {
    slug = slug.substring(0, options.maxLength);
    slug = slug.replace(new RegExp(`${sep}$`), "");
  }

  return slug;
}
