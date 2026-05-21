import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        muted: "hsl(var(--muted))",
        accent: "hsl(var(--accent))"
      },
      boxShadow: {
        glass: "0 24px 80px rgba(15, 23, 42, 0.14)"
      },
      backgroundImage: {
        "mesh": "radial-gradient(circle at 20% 20%, rgba(20,184,166,.22), transparent 28%), radial-gradient(circle at 80% 10%, rgba(79,70,229,.20), transparent 28%), radial-gradient(circle at 55% 85%, rgba(244,114,182,.16), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
