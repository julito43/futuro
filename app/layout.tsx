import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elfuturo | Inteligencia económica y tecnológica",
  description: "Un centro de inteligencia para comprender la economía global y los avances que transforman el futuro.",
  applicationName: "Elfuturo",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "Elfuturo", statusBarStyle: "black-translucent" }
};

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}