// Converts the text of the input to the value the server expects: a number, or null when empty
export const parseReadingTime = (text: string): number | null =>
  text.trim() === "" ? null : Number(text);
