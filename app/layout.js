import { DM_Mono, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "../styles/global.css";
import "../styles/site.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { site } from "@/data/site";

const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono" });
// This Next.js version's next/font/google doesn't include Instrument Sans.
const sans = localFont({
  src: "../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-sans",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  themeColor: "#f7f3ec",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Nav />
        <main className="app">{children}</main>
        <Footer />
        {/* Icons on the inner pages. The header, footer and homepage don't need it. */}
        <Script src="https://kit.fontawesome.com/a31bdd6d95.js" crossOrigin="anonymous" strategy="lazyOnload" />
      </body>
    </html>
  );
}
