/** @type {import('tailwindcss').Config} */
// ─────────────────────────────────────────────────────────────────────────────
// Sunstone (Lumos) Design System — the single source of truth for visual style.
// Tokens mirror "Sunstone Brand Guidelines.md" verbatim: deep navy #22366A on
// off-white with warm gold #C88C32 accents. Public Sans only. Flat surfaces.
//
// The legacy Material-3 token names (primary / on-surface / surface-container /
// outline-variant …) are kept as ALIASES pointing at brand values, so existing
// markup resolves to the brand palette without renaming every class.
// ─────────────────────────────────────────────────────────────────────────────
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // ─── Brand palette (canonical names) ───
        navy: {
          DEFAULT: "#22366A", // --color-primary
          hover: "#405792", // --color-primary-5
          pressed: "#151F39", // --color-primary-4
          disabled: "#909AB4", // --color-primary-2
          alt: "#F5F6FA", // --color-primary-3 (alt surface / hover row)
        },
        gold: {
          DEFAULT: "#C88C32", // --color-secondary
          2: "#DEC79E",
          3: "#F2E8D8",
        },
        // async learning product accents (resource pages copy that UI verbatim)
        "brand-purple": "#7c3aed",
        "brand-purple-dark": "#6d28d9",
        // functional
        success: { DEFAULT: "#40BF7F", text: "#26734C", tint: "#E0F5EB" },
        info: { DEFAULT: "#33A9FF", text: "#005999", tint: "#DEF1FF" },
        warning: { DEFAULT: "#FFB21A", text: "#996600", tint: "#FFF3DA" },

        // ─── Legacy M3 aliases → brand values ───
        primary: "#22366A", // navy — primary buttons, active tabs, links
        "on-primary": "#FFFFFF",
        "primary-container": "#151F39", // dark navy surface
        "on-primary-container": "#B9C0D6",
        "primary-fixed": "#E7EAF3",
        "primary-fixed-dim": "#B9C0D6",
        "inverse-primary": "#B9C0D6",

        secondary: "#C88C32", // gold — accents, stars, highlights
        "on-secondary": "#FFFFFF",
        "secondary-container": "#F2E8D8",
        "on-secondary-container": "#85411B",
        "secondary-fixed": "#F2E8D8",
        "secondary-fixed-dim": "#DEC79E",
        "on-secondary-fixed": "#85411B",
        "on-secondary-fixed-variant": "#85411B",

        tertiary: "#22366A",
        "on-tertiary": "#FFFFFF",
        "tertiary-container": "#151F39",
        "on-tertiary-container": "#B9C0D6",

        // surfaces (white + the single off-white alt + subtle navy-grey tints)
        background: "#F5F6FA",
        surface: "#FFFFFF",
        "surface-bright": "#FFFFFF",
        "surface-dim": "#ECEEF3",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F5F6FA",
        "surface-container": "#F5F6FA",
        "surface-container-high": "#ECEEF3",
        "surface-container-highest": "#E6E8EE",
        "inverse-surface": "#151F39",
        "inverse-on-surface": "#F5F6FA",

        // text / foreground
        "on-surface": "#0C0C0C", // --fg-1 (body text)
        "on-background": "#0C0C0C",
        "on-surface-variant": "#4B4B4B", // --fg-2 (≈ 0.70 alpha)

        // borders / dividers
        outline: "#C9C9CD", // --border-2 (input borders, ≈ 0.20 alpha)
        "outline-variant": "#E2E2E5", // --border-1 (dividers, ≈ 0.10 alpha)
        "surface-tint": "#22366A",

        // error
        error: "#910808", // --color-error-2 (text)
        "on-error": "#FFFFFF",
        "error-container": "#FEE2E2", // --color-error-5
        "on-error-container": "#910808",
      },
      borderRadius: {
        none: "0",
        DEFAULT: "4px", // buttons, inputs, alerts
        sm: "4px",
        md: "6px", // tooltips
        lg: "8px", // cards, toasts, tabs
        xl: "12px", // tags, popups
        chip: "22px", // chips
        full: "9999px", // avatars, radios, pills
      },
      spacing: {
        "margin-mobile": "20px",
        unit: "8px",
        gutter: "24px",
        "margin-desktop": "64px",
        "container-max": "1280px",
      },
      maxWidth: { "container-max": "1280px" },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.10)",
        md: "0 2px 8px rgba(0,0,0,0.12)",
        lg: "0 4px 12px rgba(0,0,0,0.15)",
        xl: "0 8px 32px rgba(0,0,0,0.15)",
        overlay: "0 12px 48px rgba(0,0,0,0.15)",
      },
      fontFamily: {
        // ONE font. All legacy family tokens collapse onto Public Sans.
        sans: ["Public Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        wix: ["Wix Madefor Text", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        "display-lg": ["Public Sans", "sans-serif"],
        "display-lg-mobile": ["Public Sans", "sans-serif"],
        display: ["Public Sans", "sans-serif"],
        "headline-lg": ["Public Sans", "sans-serif"],
        "headline-md": ["Public Sans", "sans-serif"],
        headline: ["Public Sans", "sans-serif"],
        "body-lg": ["Public Sans", "sans-serif"],
        "body-md": ["Public Sans", "sans-serif"],
        body: ["Public Sans", "sans-serif"],
        "label-md": ["Public Sans", "sans-serif"],
        "label-sm": ["Public Sans", "sans-serif"],
        label: ["Public Sans", "sans-serif"],
      },
      fontSize: {
        // Brand scale — absolute px line-heights, no negative tracking.
        "display-lg": ["48px", { lineHeight: "56px", fontWeight: "700" }], // hero (desktop)
        "display-lg-mobile": ["36px", { lineHeight: "42px", fontWeight: "700" }], // h2
        "headline-lg": ["36px", { lineHeight: "42px", fontWeight: "700" }], // page title
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "700" }], // section title
        "body-lg": ["20px", { lineHeight: "28px", fontWeight: "400" }], // b1 desktop
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }], // b1
        "label-md": ["16px", { lineHeight: "24px", fontWeight: "600" }], // t1
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "600" }], // caption-1
      },
      transitionTimingFunction: { standard: "cubic-bezier(0.4, 0, 0.2, 1)" },
      transitionDuration: { fast: "150ms", base: "200ms" },
    },
  },
  plugins: [],
};
