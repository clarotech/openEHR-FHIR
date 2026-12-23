/**
 * Wraps each line of highlighted HTML in <span class="line">, so CSS can number the lines in a gutter
 * (see .code-block in global.css). The highlighters never emit a token that spans a line break, so
 * splitting on newlines keeps every tag balanced.
 */
export const numberLines = (html: string) =>
  html
    .replace(/\n$/, '')
    .split('\n')
    .map((line) => `<span class="line">${line}</span>`)
    .join('\n');
