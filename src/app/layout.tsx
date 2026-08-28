import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

/* =========================================================
   SITE METADATA
   ========================================================= */

export const metadata: Metadata = {
  metadataBase: new URL("https://adityapachouri.site"),

  title: {
    default: "Aditya Pachouri — Full Stack & AI Developer",
    template: "%s | Aditya Pachouri",
  },

  description:
    "I’m Aditya Pachouri, a Full Stack & AI Developer. I build intelligent, modern web applications using Next.js, FastAPI, Firebase, and machine learning models.",

  keywords: [
    "Aditya Pachouri",
    "Full Stack Developer",
    "AI Developer",
    "Next.js Developer",
    "FastAPI",
    "Firebase",
    "Freelance Web Developer India",
    "AI Web Apps",
    "Machine Learning Integration",
  ],

  openGraph: {
    title: "Aditya Pachouri — Full Stack & AI Developer",

    description:
      "Building AI-powered, full stack web apps using Next.js, Node.js, Firebase, and FastAPI. Let's bring your ideas to life.",

    url: "https://adityapachouri.site",

    siteName: "Aditya Pachouri Portfolio",

    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Aditya Pachouri Portfolio – Full Stack & AI Developer",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Aditya Pachouri — Full Stack & AI Developer",

    description:
      "I build AI-powered, full stack web apps using Next.js, FastAPI, and Firebase.",

    images: ["/og.png"],

    creator: "@aditya_pachouri",
  },

  alternates: {
    canonical: "https://adityapachouri.site",
  },

  authors: [
    {
      name: "Aditya Pachouri",
      url: "https://adityapachouri.site",
    },
  ],

  category: "Portfolio",

  robots: {
    index: true,
    follow: true,
  },
};

/* =========================================================
   VIEWPORT
   Next.js 16 requires themeColor here instead of metadata
   ========================================================= */

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
};

/* =========================================================
   ROOT LAYOUT
   ========================================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        {/* =================================================
            FAVICON & BRANDING
            ================================================= */}

        <link rel="icon" href="/favicon.ico" />

        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
        />

        {/* =================================================
            JSON-LD STRUCTURED DATA
            ================================================= */}

        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",

              name: "Aditya Pachouri",

              url: "https://adityapachouri.site",

              jobTitle: "Full Stack & AI Developer",

              sameAs: [
                "https://github.com/aadityaa29",
                "https://www.linkedin.com/in/adityapachouri",
              ],
            }),
          }}
        />
      </head>

      {/* ===================================================
          BODY
          =================================================== */}

      <body
        className="
          bg-[#0A0A0C]
          font-[var(--font-body)]
          text-[#F3F2EE]
          antialiased
          selection:bg-[#FF5A2B]/30
          selection:text-[#FF5A2B]
        "
      >
        {children}

        {/* =================================================
            TOASTER
            ================================================= */}

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0A0A0C",
              color: "#F3F2EE",
              border: "1px solid rgba(255,90,43,0.4)",
              borderRadius: "10px",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}