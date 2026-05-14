import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aflowsolutions.com"),
  title: {
    default: "A Flow Solutions — App Development That Ships",
    template: "%s · A Flow Solutions",
  },
  description:
    "A senior-only app development studio. We design, build, and launch iOS, Android, and web products for ambitious teams.",
  keywords: [
    "app development",
    "iOS development",
    "Android development",
    "React Native",
    "Flutter",
    "Next.js",
    "SaaS development agency",
  ],
  authors: [{ name: "A Flow Solutions" }],
  openGraph: {
    title: "A Flow Solutions — App Development That Ships",
    description:
      "Senior-only app development studio building iOS, Android, and web products that ship and scale.",
    url: "https://aflowsolutions.com",
    siteName: "A Flow Solutions",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A Flow Solutions — App Development That Ships",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Flow Solutions — App Development That Ships",
    description: "Senior-only app development. iOS, Android, and web that ships.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "A Flow Solutions",
  url: "https://aflowsolutions.com",
  logo: "https://aflowsolutions.com/favicon.svg",
  description:
    "A senior-only app development studio. We design, build, and launch iOS, Android, and web products.",
  sameAs: [
    "https://www.linkedin.com/company/aflowsolutions",
    "https://github.com/aflowsolutions",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-surface text-ink antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
