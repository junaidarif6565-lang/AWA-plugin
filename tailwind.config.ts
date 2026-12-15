import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101828",
        blue: "#2563EB",
        cyan: "#06B6D4",
        mist: "#F5F8FC",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(16, 24, 40, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
