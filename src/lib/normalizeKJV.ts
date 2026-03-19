export function normalizeKJVText(text: string): string {
  return text
    .replace(/\u2018/g, "'")
    .replace(/\u2019/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

