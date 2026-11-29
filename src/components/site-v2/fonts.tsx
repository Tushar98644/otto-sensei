import { Geist_Mono, Inter } from "next/font/google";

// Inter with its optical-size axis, so the big headings draw in Inter Display (the home page's faces).
const sans = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-site-sans",
});

const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-site-mono" });

// The .site-v2 frame takes these: site-v2.css reads both variables.
export const SITE_V2_FONT_CLASSES = `${sans.variable} ${mono.variable}`;

// Toasts and dialogs render outside the frame, so they read --font-inter while a public page is open.
export function SiteV2Fonts() {
  return (
    <style href="site-v2-fonts" precedence="default">
      {`:root:has(.site-v2){--font-inter:${sans.style.fontFamily}}`}
    </style>
  );
}
