import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";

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
  authors: [{ name: "Aditya Pachouri", url: "https://adityapachouri.site" }],
  category: "Portfolio",
  themeColor: "#0f172a",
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
    <html lang="en">
      <head>
        {/* Favicon & Branding */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0f172a" />

        {/* JSON-LD Structured Data (for Google Knowledge Panel) */}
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

      <body
        className="bg-slate-950 text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-100"
      >
        {children}

        {/* Toaster Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0f172a",
              color: "white",
              border: "1px solid #22d3ee",
              borderRadius: "10px",
              fontFamily: "Inter, sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
