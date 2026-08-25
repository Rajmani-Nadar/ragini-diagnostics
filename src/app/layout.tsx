import type { Metadata } from "next";
import "./globals.css";
import GlobalSearch from "@/components/GlobalSearch";

export const metadata: Metadata = {
  metadataBase: new URL("https://raginidiagnostics.example.com"),
  title: "Ragini Diagnostics | Blood Tests & Health Checkups",
  applicationName: "Ragini Diagnostics",
  description:
    "Accurate blood tests, health checkup packages, and trusted diagnostic services.",
  openGraph: {
    title: "Ragini Diagnostics | Blood Tests & Health Checkups",
    description: "Accurate blood tests, health checkup packages, and trusted diagnostic services from Ragini Diagnostics.",
    type: "website",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ragini Diagnostics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ragini Diagnostics | Blood Tests & Health Checkups",
    description: "Accurate blood tests, health checkup packages, and trusted diagnostic services.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <GlobalSearch />
      </body>
    </html>
  );
}
