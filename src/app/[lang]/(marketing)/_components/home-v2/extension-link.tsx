import { CHROME_STORE_URL } from "@/lib/extension/store";
import { HOME_ANCHORS } from "./context";

// Otto for Chrome's store listing in a new tab, or the page's Chrome band while there's no listing.
export function ExtensionLink({ className, label }: { className: string; label: string }) {
  if (!CHROME_STORE_URL) {
    return (
      <a className={className} href={`#${HOME_ANCHORS.chrome}`}>
        {label}
      </a>
    );
  }
  return (
    <a className={className} href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
