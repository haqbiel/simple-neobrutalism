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
  description: "Portfolio of John Doe, a Junior Fullstack Developer specializing in modern web technologies, backend logic, and frontend creativity.",
  openGraph: {
    title: "John Doe | Fullstack Developer",
    description: "Portfolio of John Doe, a Junior Fullstack Developer.",
    type: "profile",
    url: "https://johndoe-portfolio.com", // Placeholder
  }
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
