import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { navy: "#142D52", blue: "#2463C5", gold: "#F2B544", mist: "#F5F7FB" }, fontFamily: { sans: ["Arial", "sans-serif"] }, boxShadow: { soft: "0 18px 50px rgba(20,45,82,.09)" } } }, plugins: [] };
export default config;
