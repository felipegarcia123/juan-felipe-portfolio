import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const title = "Juan Felipe García | Data Science, Analytics & AI";
const description = "Portfolio of Juan Felipe García — Data Science, Analytics and Applied AI projects focused on real-world business problems.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Juan Felipe García" },
  description,
  authors: [{ name: "Juan Felipe García" }],
  openGraph: { title, description, type: "website", locale: "en_US", siteName: "Juan Felipe García" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
