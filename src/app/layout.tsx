import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nutrilens.app"),
  title: {
    default: "NutriLens — See beyond the plate",
    template: "%s | NutriLens",
  },
  description:
    "Make every bite more intentional. Scan meals and packaged food, understand your nutrition, and build habits with NutriLens AI.",
  applicationName: "NutriLens",
  keywords: ["AI nutrition", "food scanner", "calorie tracker", "Indian food", "macro tracker", "nutrition insights"],
  openGraph: {
    title: "NutriLens — See beyond the plate",
    description: "A clearer picture of what you eat. AI-powered food understanding, nutrition insights and progress tracking.",
    type: "website",
    siteName: "NutriLens",
  },
  twitter: {
    card: "summary_large_image",
    title: "NutriLens — See beyond the plate",
    description: "Make every bite more intentional.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f4ed",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
