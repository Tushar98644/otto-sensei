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

// Toasts, dialogs and the skip link render outside the frame, so :root gets the same faces while a public page is open.
export function SiteV2Fonts() {
  const faces = `--font-site-sans:${sans.style.fontFamily};--font-site-mono:${mono.style.fontFamily}`;
  return (
    <style href="site-v2-fonts" precedence="default">
      {`:root:has(.site-v2){--font-inter:${sans.style.fontFamily};${faces}}`}
    </style>
  );
}
