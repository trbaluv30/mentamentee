import { Inter, Noto_Sans_Tamil, Playfair_Display } from "next/font/google";

// Option A: Playfair Display (headings) + Inter (body).
// next/font downloads these at build time and serves them from our own domain, so there is no
// request to Google when a visitor loads the page, and the CSP can stay "font-src 'self'".
// Latin subset only, one heading weight, and font-display: swap, so text shows at once on slow networks.
export const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-heading",
});

export const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

// Tamil, for the one Tamil line that closes the About page. Tamil subset only, one weight, no preload:
// the browser fetches it only on a page that shows Tamil text, and system Tamil fonts show first (swap).
export const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["600"],
  display: "swap",
  preload: false,
  fallback: ["Latha", "Nirmala UI", "Tamil Sangam MN", "Noto Sans Tamil", "sans-serif"],
});
