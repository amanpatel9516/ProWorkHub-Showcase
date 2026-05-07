import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "ProWorkHub — Expert Academic & Technical Solutions",
  description: "Submit your projects, assignments, websites, and portfolios. Get high-quality, custom solutions from verified experts. Trusted by 500+ students.",
  keywords: "freelance, assignments, web development, portfolio, student projects, academic help",
  openGraph: {
    title: "ProWorkHub — Expert Academic & Technical Solutions",
    description: "Submit your projects and get custom solutions from verified experts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
