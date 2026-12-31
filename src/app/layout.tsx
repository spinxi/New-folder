import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { scanBrandAssets } from "@/lib/brand-assets";
import { TopProgressBar } from "@/components/TopProgressBar";
import { CartToast } from "@/components/CartToast";

const notoGeorgian = Noto_Sans_Georgian({
  variable: "--font-noto-georgian",
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "i-mobile.ge — სმარტფონები და ტექნიკა | Concept Demo",
  description:
    "i-mobile.ge concept storefront — smartphones, audio, charging, cases, smartwatches, and gaming gear in Tbilisi, Georgia.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8FAFC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const brandAssets = scanBrandAssets();

  return (
    <html
      lang="ka"
      className={`${notoGeorgian.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal antialiased">
        <StoreProvider
          logoUrl={brandAssets.logoUrl}
          availableBrandFiles={brandAssets.availableFiles}
        >
          <TopProgressBar />
          {children}
          <CartToast />
        </StoreProvider>
      </body>
    </html>
  );
}
