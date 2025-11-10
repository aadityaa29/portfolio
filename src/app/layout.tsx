import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Aditya Pachouri | Portfolio",
  description: "Full Stack & AI Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0f172a",
              color: "white",
              border: "1px solid #22d3ee",
              borderRadius: "10px",
            },
          }}
        />
      </body>
    </html>
  );
}
