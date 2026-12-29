import { Outfit } from "next/font/google";
import "./globals.css";
import "./mg.css";
import SiteChrome from "@/components/layout/SiteChrome";
import { empresa } from "@/helpers/empresa";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = { metadataBase: new URL(empresa.site) };

export const viewport = { themeColor: "#F6BE25" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={outfit.className}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
