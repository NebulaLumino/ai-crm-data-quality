import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AI CRM Data Quality Scanner", description: "AI-powered AI CRM Data Quality Scanner" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
