import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { VisitorTracker } from "@/components/VisitorTracker";

export const metadata: Metadata = {
  title: "Roshan M Varghese — Software Developer & Systems Architect",
  description:
    "Personal portfolio of Roshan M Varghese — Enterprise Application Developer (LIMS, QMS, CRM, SI) building AI-integrated web apps, e-commerce platforms, and polyglot software systems.",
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
