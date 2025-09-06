
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import {  AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "JanMarg – Civic Issue Reporting for Jharkhand",
  description:
    "JanMarg empowers citizens to report civic issues and track government action. Cleaner, greener, safer cities for all.",
  keywords: [
    "JanMarg",
    "Jharkhand",
    "Civic Issues",
    "Government",
    "Reporting",
    "Clean City",
    "Green City",
    "Citizen Engagement",
  ],
  authors: [{ name: "JanMarg Team" }],
  creator: "JanMarg Team",
  themeColor: "#17725A",
  openGraph: {
    title: "JanMarg – Civic Issue Reporting for Jharkhand",
    description:
      "JanMarg empowers citizens to report civic issues and track government action. Cleaner, greener, safer cities for all.",
    url: "https://janmarg.in",
    siteName: "JanMarg",
    images: [
      {
        url: "/janmarg-og.png",
        width: 1200,
        height: 630,
        alt: "JanMarg Civic Issue Reporting",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
        style={{ minHeight: "100vh", background: "var(--color-background)" }}
      >
        {/* <AuthProvider> */}
          <main style={{ paddingTop: "64px", minHeight: "calc(100vh - 220px)" }}>
            {children}
          </main>
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
