import { DM_Mono, Instrument_Sans, Playfair_Display } from "next/font/google";
import "../styles/base.css";
import "../styles/site.css";
import "../styles/pages.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { businessData } from "@/data/site/structured";

const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport = { themeColor: "#f7f3ec" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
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
