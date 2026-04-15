import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./ui/nav-bar";
import { ThemeProvider } from "./components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nami Sharifzadeh - Software Developer & AI Enthusiast",
  description: "I build scalable web applications, cloud-native systems, and AI-assisted tools — with 10+ years of experience across enterprise software, logistics, and modern frontend development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       
        <ThemeProvider
          attribute="data-theme"           // adds .dark to <html>
          defaultTheme="system"       // or "dark" / "light"
          enableSystem
          storageKey="my-app-theme"        // optional but recommended
          themes={["light", "dark", "blue"]} // ← important: list all possible values
          disableTransitionOnChange   // ← prevents flash during toggle
        >
           <NavBar />
          {children}
        </ThemeProvider>
        
      </body>
    </html>
  );
}
