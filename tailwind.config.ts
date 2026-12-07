import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { previx: { navy: "#10243a", blue: "#1769aa", gold: "#f2b544", pale: "#f3f7fb" } } } },
  plugins: []
};
export default config;
