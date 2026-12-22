import "../styles/global.css";
import "../styles/site.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

// Loaded by link because this Next.js version's next/font doesn't include Instrument Sans.
const fontsUrl =
  "https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Instrument+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap";

export const metadata = {
  title: "Varanasi Photo Tours | Photography Tours and Workshops",
  description:
    "Photography guided tours of Varanasi for all skill levels. Photo tours, workshops and fixer services in Varanasi and across India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontsUrl} />
      </head>
      <body>
        <Nav />
        <main className="app">{children}</main>
        <Footer />
        <script
          src="https://kit.fontawesome.com/a31bdd6d95.js"
          crossOrigin="anonymous"
          async
        ></script>
      </body>
    </html>
  );
}
