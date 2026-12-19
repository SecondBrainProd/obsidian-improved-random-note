/**
 * Pure matching helpers for tag and property filters.
 * Kept free of Obsidian imports so they can be unit-tested in plain Node.
 */

/** Split a comma-separated settings value into trimmed, non-empty items. */
export function parseList(value: string): string[] {
    return value.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

/** Lower-case a tag and make sure it starts with '#'. */
export function normalizeTag(tag: string): string {
    const t = tag.trim().toLowerCase();
    return t.startsWith('#') ? t : '#' + t;
}

/**
 * True if any of the note's tags matches any wanted tag.
 * With `includeNested`, a wanted `#a` also matches `#a/b` and `#a/b/c`.
 */
export function hasAnyTag(fileTags: string[], wantedTags: string[], includeNested: boolean): boolean {
    const have = fileTags.map(normalizeTag);
    return wantedTags.map(normalizeTag).some(w =>
        have.some(h => h === w || (includeNested && h.startsWith(w + '/')))
    );
}

/** Lower-cased string forms of a single frontmatter value, with and without [[wikilink]] brackets. */
function valueForms(value: unknown): string[] {
    const s = String(value).trim().toLowerCase();
    const link = s.match(/^\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/);
    return link ? [s, link[1].trim()] : [s];
}

function isSet(value: unknown): boolean {
    if (Array.isArray(value)) return value.length > 0;
    return !!value;
}

/**
 * Match one property spec against a note's frontmatter.
 * - `key`        → the property exists and is set (not empty, false, 0 or an empty list)
 * - `key:value`  → the property equals value, or contains it when it is a list
 * Keys and values are compared case-insensitively.
 */
export function matchesProperty(frontmatter: Record<string, unknown> | undefined | null, spec: string): boolean {
    if (!frontmatter) return false;
    const colon = spec.indexOf(':');
    const key = (colon > -1 ? spec.substring(0, colon) : spec).trim().toLowerCase();
    const wanted = colon > -1 ? spec.substring(colon + 1).trim().toLowerCase() : undefined;
    if (!key) return false;

    const realKey = Object.keys(frontmatter).find(k => k.toLowerCase() === key);
    if (realKey === undefined) return false;
    const value = frontmatter[realKey];

    if (wanted === undefined) return isSet(value);
    if (value === null || value === undefined) return false;
    const items = Array.isArray(value) ? value : [value];
    return items.some(item => valueForms(item).includes(wanted));
}

/** True if the frontmatter matches at least one of the property specs. */
export function matchesAnyProperty(frontmatter: Record<string, unknown> | undefined | null, specs: string[]): boolean {
    return specs.some(spec => matchesProperty(frontmatter, spec));
}
