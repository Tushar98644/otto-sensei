import { SiteFontVariables } from "./site-font-variables";

// The faces are declared in globals.css, so a not-found page adds no font stylesheet or preload to any page.
export function NotFoundFonts() {
  return (
    <>
      <SiteFontVariables
        sans={`"Not Found Sans", "Not Found Sans Fallback"`}
        display={`"Not Found Display", "Not Found Display Fallback"`}
      />
      {/* The variables site-v2.css reads for the frame's sans and mono faces. */}
      <style href="not-found-site-fonts" precedence="default">
        {`:root{--font-site-sans:"Not Found Sans","Not Found Sans Fallback";--font-site-mono:ui-monospace,SFMono-Regular,Menlo,monospace}`}
      </style>
    </>
  );
}
