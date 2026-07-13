import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://flyingsaucerconsulting.com"),
  title: {
    default: "Flying Saucer Consulting | Constraint-Led Transformation",
    template: "%s | Flying Saucer Consulting",
  },
  description:
    "Canada-based management consulting for measurable gains in profit, project delivery, service quality, and organizational performance.",
  keywords: [
    "management consulting Canada",
    "Theory of Constraints consulting",
    "Critical Chain Project Management",
    "business transformation",
    "service delivery consulting",
  ],
  icons: {
    icon: "/brand/flying-saucer-mark.png",
    shortcut: "/brand/flying-saucer-mark.png",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: "Flying Saucer Consulting",
    title: "Find the constraint. Unlock performance.",
    description:
      "Canada-based, globally proven management consulting for leaders pursuing measurable transformation without unnecessary risk.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Flying Saucer Consulting — Find the constraint. Unlock performance.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Find the constraint. Unlock performance.",
    description:
      "Constraint-led management consulting for measurable business results.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
