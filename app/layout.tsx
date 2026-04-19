import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "./components/Light";
import Navbar from "../app/components/Navbar"
const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
  weight: ["100"],
  display: "swap",
  preload: false, // only load when actually used
});

export const metadata: Metadata = {
  title: "DevDuBix",
  description: "OAU google developer student club",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${schibstedGrotesk.variable} ${martianMono.variable} antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar></Navbar>
        <div className="absolute inset-0 top-0 2-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-center-offset"
            raysColor="#00ffff"
            raysSpeed={0.5}
            lightSpread={0.8}
            rayLength={1.2}
            followMouse={true}
            mouseInfluence={0.02}
            noiseAmount={0.1}
            distortion={0.01}
            className="custom-rays"
          />
        </div>
        {children}
      </body>
    </html>
  );
}