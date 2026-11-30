import type { Metadata } from "next";
import { Inter, Inter_Tight, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-tc",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const siteOrigin = new URL(siteUrl).origin;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const ogImageUrl = `${basePath}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Stanley Chen 陳冠宇 | Online 1-on-1 English Coaching · 線上一對一英文家教",
  description:
    "Structured, personalized online 1-on-1 EFL tutoring via Google Meet. TOEIC 990, IELTS 8.0, GEPT Advanced. 4+ years experience across business English, exam prep, conversation, and kids & teens.",
  openGraph: {
    title: "Stanley Chen 陳冠宇 | Online 1-on-1 English Coaching",
    description:
      "TOEIC 990 · IELTS 8.0 · GEPT Advanced · 4+ years teaching online (Etalking, AMC). Book a free 25-min trial & level assessment.",
    type: "website",
    locale: "zh_TW",
    alternateLocale: ["en_US"],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Stanley Chen · Online 1-on-1 English Coaching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stanley Chen 陳冠宇 | Online 1-on-1 English Coaching",
    description:
      "TOEIC 990 · IELTS 8.0 · GEPT Advanced · Book a free 25-min trial & level assessment.",
    images: [ogImageUrl],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("theme");
    var isDark = saved === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", isDark ? "dark" : "light");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant-TW"
      suppressHydrationWarning
      className={`${interTight.variable} ${inter.variable} ${notoSansTC.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-zinc-50 text-zinc-900 antialiased selection:bg-zinc-900 selection:text-zinc-50 dark:bg-zinc-950 dark:text-zinc-50 dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
