export const EMOJI_PALETTES = [
  {
    id: "colors",
    label: "रंग",
    marker: "🎨",
    symbols: ["🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "⚫", "⚪", "🟤", "🔺", "🔻", "🔸", "🔹", "🔘", "⭐", "🌟"],
  },
  {
    id: "nature",
    label: "प्रकृति",
    marker: "🌍",
    symbols: ["🍀", "🌱", "🌿", "🌵", "🌲", "🌳", "🌴", "🌾", "🍄", "🌺", "🌻", "🌼", "🌷", "🌸", "🌹", "🪷"],
  },
  {
    id: "space",
    label: "अंतरिक्ष",
    marker: "🚀",
    symbols: ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘", "🌙", "🌚", "🌛", "🌜", "🌝", "🌞", "🌟", "🪐"],
  },
] as const;

export type EmojiPaletteId = (typeof EMOJI_PALETTES)[number]["id"];

const CODE_PREFIX = "🔐";

export function encodeTextWithEmojis(text: string, paletteId: EmojiPaletteId): string {
  if (text.length === 0) {
    throw new Error("पहले अपना संदेश लिखें।");
  }

  const palette = EMOJI_PALETTES.find((item) => item.id === paletteId);
  if (!palette) {
    throw new Error("इमोजी शैली नहीं मिली।");
  }

  const output = [CODE_PREFIX, palette.marker];
  const bytes = new TextEncoder().encode(text);

  for (const byte of bytes) {
    output.push(palette.symbols[(byte >> 4) & 0x0f]);
    output.push(palette.symbols[byte & 0x0f]);
  }

  return output.join(" ");
}

export function decodeEmojiText(encoded: string): string {
  const tokens = Array.from(encoded.replace(/\s/gu, ""));

  if (tokens[0] !== CODE_PREFIX || tokens.length < 4) {
    throw new Error("यह इमोजी कोड नहीं पहचाना गया।");
  }

  const palette = EMOJI_PALETTES.find((item) => item.marker === tokens[1]);
  if (!palette) {
    throw new Error("इस कोड की इमोजी शैली पहचान में नहीं आई।");
  }

  const encodedValues = tokens.slice(2);
  if (encodedValues.length % 2 !== 0) {
    throw new Error("इमोजी कोड अधूरा है। पूरा कोड फिर से कॉपी करें।");
  }

  const values = new Map<string, number>();
  palette.symbols.forEach((symbol, index) => values.set(symbol, index));
  const bytes: number[] = [];

  for (let index = 0; index < encodedValues.length; index += 2) {
    const high = values.get(encodedValues[index]);
    const low = values.get(encodedValues[index + 1]);

    if (high === undefined || low === undefined) {
      throw new Error("कोड में कोई इमोजी बदला या गायब है।");
    }

    bytes.push((high << 4) | low);
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
  } catch {
    throw new Error("यह कोड अधूरा या सही क्रम में नहीं है।");
  }
}