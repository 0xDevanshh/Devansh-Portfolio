import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getProfile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Handwriting for the decorative corkboard notes only; body text stays Geist.
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

const profile = getProfile();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Devansh Sharma | Full Stack AI Engineer",
    template: "%s | Devansh Sharma",
  },
  description: profile.tagline,
  applicationName: profile.name,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    url: "/",
    siteName: profile.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased`}
    >
      <body className="bg-background text-foreground">
        <TooltipProvider>{children}</TooltipProvider>
        {/* theme prop overrides next-themes (no ThemeProvider: the site is dark-only) */}
        <Toaster theme="dark" position="bottom-right" mobileOffset={{ bottom: "5.5rem" }} />
      </body>
    </html>
  );
}
