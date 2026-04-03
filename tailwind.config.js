import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        surface: {
          DEFAULT: "var(--ev-surface)",
          dim: "var(--ev-surface-dim)",
          bright: "var(--ev-surface-bright)",
          variant: "var(--ev-surface-variant)",
          container: {
            DEFAULT: "var(--ev-surface-container)",
            low: "var(--ev-surface-container-low)",
            lowest: "var(--ev-surface-container-lowest)",
            high: "var(--ev-surface-container-high)",
            highest: "var(--ev-surface-container-highest)",
          },
        },
        "on-surface": {
          DEFAULT: "var(--ev-on-surface)",
          variant: "var(--ev-on-surface-variant)",
        },
        "on-background": "var(--ev-on-background)",
        "on-primary": "var(--ev-on-primary)",
        "on-primary-container": "var(--ev-on-primary-container)",
        "primary-container": "var(--ev-primary-container)",
        "primary-fixed": "var(--ev-primary-fixed)",
        "secondary-container": "var(--ev-secondary-container)",
        "on-secondary": "var(--ev-on-secondary)",
        "on-secondary-fixed": "var(--ev-on-secondary-fixed)",
        "on-secondary-fixed-variant": "var(--ev-on-secondary-fixed-variant)",
        "on-secondary-container": "var(--ev-on-secondary-container)",
        "secondary-fixed": "var(--ev-secondary-fixed)",
        tertiary: {
          DEFAULT: "var(--ev-tertiary)",
          container: "var(--ev-tertiary-container)",
          fixed: "var(--ev-tertiary-fixed)",
        },
        "on-tertiary": "var(--ev-on-tertiary)",
        "on-tertiary-container": "var(--ev-on-tertiary-container)",
        "on-tertiary-fixed": "var(--ev-on-tertiary-fixed)",
        "on-tertiary-fixed-variant": "var(--ev-on-tertiary-fixed-variant)",
        outline: {
          DEFAULT: "var(--ev-outline)",
          variant: "var(--ev-outline-variant)",
        },
      },
      spacing: {
        gutter: "var(--layout-gutter)",
        section: "var(--section-space-y)",
        "section-lg": "var(--section-space-y-lg)",
        "section-sm": "var(--section-space-y-sm)",
        "stack-sm": "var(--stack-sm)",
        stack: "var(--stack)",
        "stack-lg": "var(--stack-lg)",
        "stack-xl": "var(--stack-xl)",
        "stack-2xl": "var(--stack-2xl)",
      },
      maxWidth: {
        layout: "var(--layout-max)",
        content: "var(--content-narrow)",
        "content-md": "var(--content-mid)",
        hero: "var(--content-hero)",
        "content-wide": "var(--content-wide)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 6px)",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        headline: ["Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
