/** Black, orange and paper only: the same palette as the website (nyxgenit-website/docs/palette-decision.md). */
const colors = {
  light: {
    text: "#0b0b0f",
    /** Orange for text and icons: darker than `primary`, which is too pale on paper. */
    tint: "#b83c08",

    background: "#faf7f2",
    foreground: "#0b0b0f",

    card: "#faf7f2",
    cardForeground: "#0b0b0f",

    primary: "#ff671e",
    primaryForeground: "#0b0b0f",

    secondary: "#ffe6d8",
    secondaryForeground: "#0b0b0f",

    muted: "#ffe6d8",
    mutedForeground: "#5f5e5e",

    accent: "#ffc9aa",
    accentForeground: "#0b0b0f",

    destructive: "#b83c08",
    destructiveForeground: "#faf7f2",

    border: "#cfcdc9",
    input: "#cfcdc9",
  },

  dark: {
    text: "#faf7f2",
    tint: "#ff671e",

    background: "#0b0b0f",
    foreground: "#faf7f2",

    card: "#15151b",
    cardForeground: "#faf7f2",

    primary: "#ff671e",
    primaryForeground: "#0b0b0f",

    secondary: "#15151b",
    secondaryForeground: "#faf7f2",

    muted: "#15151b",
    mutedForeground: "#a6a4a3",

    accent: "#15151b",
    accentForeground: "#faf7f2",

    destructive: "#ff671e",
    destructiveForeground: "#0b0b0f",

    border: "#2b2b31",
    input: "#2b2b31",
  },

  radius: 12,
};

export default colors;
