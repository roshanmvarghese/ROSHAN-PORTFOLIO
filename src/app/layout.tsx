import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { VisitorTracker } from "@/components/VisitorTracker";

export const metadata: Metadata = {
  title: "Roshan M Varghese — Enterprise Application & Full-Stack Developer",
  description:
    "Luxury developer portfolio of Roshan M Varghese. Enterprise LIMS, QMS, CRM & System Integration engineer crafting resilient backends and refined web experiences.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  keywords: [
    "Roshan M Varghese",
    "Enterprise Application Developer",
    "ASP.NET Core",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "LIMS",
    "Full-Stack Developer Kerala",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-black text-[#f5f5f7]">
        <MotionProvider>
          <VisitorTracker />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
