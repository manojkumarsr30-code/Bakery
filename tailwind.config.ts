import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { cream: "#FBF4E8", butter: "#F2E3C6", choc: "#3B2417", caramel: "#C68B4E", blush: "#F3D9D0" },
    fontFamily: { display: ["var(--font-display)", "serif"], body: ["var(--font-body)", "sans-serif"] } } }, plugins: [] } satisfies Config;
