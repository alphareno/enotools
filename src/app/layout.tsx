import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SearchProvider } from "@/components/SearchProvider";
import { Dock } from "@/components/Dock";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";

const display = localFont({
  src: "./fonts/big-shoulders-display-latin.woff2",
  weight: "700 900",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "./fonts/barlow-semi-condensed-400-latin.woff2", weight: "400" },
    { path: "./fonts/barlow-semi-condensed-500-latin.woff2", weight: "500" },
    { path: "./fonts/barlow-semi-condensed-600-latin.woff2", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "500 700",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EnoTools | Free Browser Tools for Developers and Office Work",
    template: "%s | EnoTools",
  },
  description:
    "Free online tools for developers and office work: QR codes, JSON formatting, regex testing, encoding, hashing, and more. Tools run in your browser and do not upload your input.",
  keywords: [
    "developer tools",
    "online utilities",
    "QR code generator",
    "JSON formatter",
    "regex tester",
    "base64",
    "hash generator",
    "JWT decoder",
    "CSS generator",
    "text tools",
    "free tools",
  ],
  authors: [{ name: "EnoTools" }],
  creator: "EnoTools",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://enotools.dev",
    siteName: "EnoTools",
    title: "EnoTools | Free Browser Tools for Developers and Office Work",
    description:
      "Free online tools for developers and office work. Tools run in your browser and do not upload your input.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "EnoTools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EnoTools | Free Browser Tools for Developers and Office Work",
    description:
      "Free online tools for developers and office work.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} min-h-screen p-3 pb-[104px] font-sans antialiased md:p-6`}
      >
        <SearchProvider>
          <div className="mx-auto grid max-w-[1200px] items-start gap-3.5 md:grid-cols-[72px_minmax(0,1fr)] md:gap-[22px]">
            <Dock />
            <div className="grid min-w-0 gap-3.5">
              <Topbar />
              <main className="min-w-0">{children}</main>
              <Footer />
            </div>
          </div>
        </SearchProvider>
      </body>
    </html>
  );
}
