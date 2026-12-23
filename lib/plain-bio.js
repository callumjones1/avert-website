// Bios may contain [text](url) links and *italics*; reduce them to plain text.
export function plainBio(bio) {
  return (bio || '').replace(/\[([^\]\n]+)\]\(https?:[^)\s]+\)/g, '$1').replace(/\*/g, '')
}
