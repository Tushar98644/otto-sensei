import { Geist_Mono, Inter } from "next/font/google";

// Inter with its optical-size axis, so the big headings draw in Inter Display.
const sans = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-home-sans",
});

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-home-mono" });

// The home page's wrapper takes these: the home-v2 tokens in globals.css read both variables.
export const HOME_FONT_CLASSES = `${sans.variable} ${mono.variable}`;

// Toasts and dialogs render outside the wrapper, so they read --font-inter while the home page is open.
export function HomeFonts() {
  return (
    <style href="home-fonts" precedence="default">
      {`:root:has(.home-v2){--font-inter:${sans.style.fontFamily}}`}
    </style>
  );
}
