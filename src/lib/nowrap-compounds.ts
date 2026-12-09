// op #1904: a title rendered as HTML with each hyphenated word ("90-day", "closed-lost", "follow-up")
// kept on one line, so a narrow screen never breaks it after the hyphen. Use with set:html.
// Plain-text uses of the title (the <title> tag, schema, sitemap) keep the raw string.

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function nowrapCompounds(title: string): string {
  return escape(title).replace(/[^\s-]+(?:-[^\s-]+)+/g, (w) => `<span class="nowrap">${w}</span>`);
}
