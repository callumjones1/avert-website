// Plain-text excerpt for news/commentary cards. Skips boilerplate lines
// ("This article was first published by…", photo credits, bylines) and joins
// paragraphs so the excerpt is always long enough to fill the card's fixed
// 3-line preview area (the visual cut-off is done with CSS line-clamp).

function stripHtml(html) {
  return html
    .replace(/<\/?(p|h[1-6]|li|br|div|figure|figcaption)[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&rsquo;|&lsquo;/g, '’')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&#\d+;/g, '')
}

const JUNK = new RegExp(
  [
    '^Written By$',
    '^Apple User$',
    '^AVERT Research Network$',
    '^Lydia Khalil$',
    '^\\d{1,2}\\s+\\w{3,}$',
    'on Unsplash',
    '^Photo:',
    '^Image:',
    '^Originally published',
    '^Orginally published',
    'first published (by|in|on|at)',
    'republished from',
  ].join('|'),
  'i'
)

export function getPreview(bodyHtml, title, length = 320) {
  if (!bodyHtml) return ''
  const titleNorm = title?.toLowerCase().trim() ?? ''
  const lines = stripHtml(bodyHtml)
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l) => l.length > 40 && !JUNK.test(l) && l.toLowerCase() !== titleNorm)

  let text = ''
  for (const l of lines) {
    text = text ? `${text} ${l}` : l
    if (text.length >= length) break
  }
  if (text.length <= length) return text
  const cut = text.slice(0, length)
  return cut.slice(0, cut.lastIndexOf(' ')) + '…'
}
