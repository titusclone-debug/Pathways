import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--sans",
});

export const metadata: Metadata = {
  title: "Pathway Counsel | Litigation & Advisory",
  description:
    "Pathway Counsel is a litigation and advisory law firm providing strategic legal advisory, dispute resolution, and courtroom representation.",
};

export const viewport: Viewport = {
  themeColor: "#061630",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable} style={{ "--serif": "var(--sans)" } as React.CSSProperties}>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
