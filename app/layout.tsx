import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { AppHeader } from "@/components/AppHeader";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "StrokeShield — prototype",
  description: "Predict, monitor, prevent: warfarin monitoring prototype. Sample data, not for clinical use.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
