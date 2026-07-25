import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "John Doe | Fullstack Developer",
  description: "Portfolio of John Doe, a Junior Fullstack Developer.",
  openGraph: {
    title: "John Doe | Fullstack Developer",
    description: "Portfolio of John Doe, a Junior Fullstack Developer.",
    url: "https://simple-neobrutalism.vercel.app/",
    type: "website",
    images: [
      {
        url: "https://www.upload.ee/image/19583551/Screenshot_2026-07-25_234545.png",
        width: 1887,
        height: 901,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Doe | Fullstack Developer",
    description: "Portfolio of John Doe, a Junior Fullstack Developer.",
    images: ["https://www.upload.ee/image/19583551/Screenshot_2026-07-25_234545.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-neo-accent selection:text-neo-dark">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
