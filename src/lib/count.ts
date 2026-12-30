/** Same idea as the tokencount CLI: an estimate of four characters per token */
export function countText(text: string) {
  return {
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    characters: text.length,
    tokens: Math.ceil(text.length / 4),
  };
}
