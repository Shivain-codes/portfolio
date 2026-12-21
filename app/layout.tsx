import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import "./globals.css";
const geist = localFont({
  src: [
    { path: "./fonts/geist-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/geist-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/geist-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/geist-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "Shivain Gupta — Software Engineer",
    template: "%s — Shivain Gupta",
  },
  description:
    "Software engineering, AI/ML, enterprise systems, and quantitative research by Shivain Gupta.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <MotionProvider>
          <Navigation />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
