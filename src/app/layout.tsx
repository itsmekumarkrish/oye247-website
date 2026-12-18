import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OyeHQ — Restaurant POS, QR Ordering & AI Automation Suite",
  description:
    "OyeHQ (oyehq.com) powers 3-click counter POS, Kitchen Display (KDS), bilingual QR menus, multi-outlet Master HQ, and 24/7 WhatsApp & voice AI.",
  metadataBase: new URL("https://oyehq.com"),
  openGraph: {
    title: "OyeHQ — Restaurant POS, QR Ordering & AI Automation Suite",
    description:
      "All-in-one Restaurant POS, QR ordering, multi-outlet reports, and WhatsApp/Voice AI across Desktop and Mobile.",
    url: "https://oyehq.com",
    siteName: "OyeHQ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
