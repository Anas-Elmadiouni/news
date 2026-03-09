/**
 * Utility to clean HTML strings from RSS/API feeds
 */
export const cleanHTML = (html: string): string => {
    if (!html) return '';

    // Remove scripts and styles
    let cleaned = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    cleaned = cleaned.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');

    // Replace <br> and other block elements with newlines for better readability
    cleaned = cleaned.replace(/<(br|p|div|li|h[1-6])\/?>/gi, '\n');

    // Remove all remaining HTML tags
    cleaned = cleaned.replace(/<[^>]+>/g, '');

    // Decode common HTML entities
    cleaned = cleaned.replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&mdash;/g, '—')
        .replace(/&ndash;/g, '–');

    // Clean up multiple spaces and empty lines
    cleaned = cleaned.replace(/\n\s*\n/g, '\n\n').trim();

    return cleaned;
};
