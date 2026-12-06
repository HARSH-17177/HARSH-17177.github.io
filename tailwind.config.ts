import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090b0f",
        paper: "#f4f1eb",
        accent: "#c5f467",
      },
    },
  },
  plugins: [],
};

export default config;
