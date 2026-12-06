import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Swayam Ruparel — Software Engineer & Systems Builder",
  description:
    "Portfolio of Swayam Ruparel. Software engineer building systems, applied 3D medical deep learning, enterprise Android security tooling, and production quantitative platforms.",
  keywords: [
    "Swayam Ruparel",
    "Software Engineer",
    "Computer Engineering",
    "Deep Learning",
    "Systems Programming",
    "FastAPI",
    "React",
    "Next.js",
    "Proxmox",
  ],
  authors: [{ name: "Swayam Ruparel", url: "https://swayamruparel.com" }],
  creator: "Swayam Ruparel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swayamruparel.com",
    title: "Swayam Ruparel — Software Engineer & Systems Builder",
    description: "More curious than certain. Systems, applied deep learning, and production software engineering.",
    siteName: "Swayam Ruparel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swayam Ruparel — Software Engineer",
    description: "More curious than certain. Systems, applied deep learning, and production software engineering.",
    creator: "@swayam_ruparel",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased min-h-dvh flex flex-col selection:bg-zinc-800 selection:text-white">
        <Navbar />
        <main className="flex-1 pt-14">{children}</main>
      </body>
    </html>
  );
}
