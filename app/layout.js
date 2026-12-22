import localFont from "next/font/local";
import "../styles/base.css";
import "../styles/site.css";
import "../styles/pages.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { businessData } from "@/data/site/structured";

// League Spartan, free under the SIL Open Font License (https://scripts.sil.org/OFL).
// It draws small and sits high on the line, so it is scaled up and moved down a little.
const font = localFont({
  src: "./fonts/league-spartan.woff2",
  weight: "100 900",
  variable: "--font",
  adjustFontFallback: false,
  declarations: [
    { prop: "size-adjust", value: "112%" },
    { prop: "ascent-override", value: "82%" },
    { prop: "descent-override", value: "22%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport = { themeColor: "#f7f3ec" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={font.variable}>
      <body>
        <JsonLd data={businessData} />
        <a href="#content" className="skip-link">Skip to content</a>
        <Nav />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
