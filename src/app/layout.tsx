import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/auth-provider";
import { Toaster } from "sonner";
import { CustomCursor } from "@/components/ui/custom-cursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Operix | Software that runs your business at the speed of a transaction",
  description: "Operix builds reliable, professional software that handles your transactions and operations without fail. POS systems and SaaS development.",
  openGraph: {
    title: "Operix | POS Systems & SaaS Development",
    description: "Reliable, professional software that handles your transactions and operations without fail.",
    type: "website",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-ink text-paper selection:bg-signal/30 selection:text-paper relative">
        {/* Global Analog Effects */}
        <div className="fixed inset-0 bg-scanlines z-[100] mix-blend-overlay pointer-events-none" />
        <div className="fixed inset-0 bg-grain z-[100] mix-blend-overlay pointer-events-none opacity-20" />
        
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: { background: '#0A0F1E', border: '1px solid rgba(74, 90, 114, 0.3)', color: '#F7F5F1', borderRadius: '4px' },
            className: 'font-mono text-sm shadow-xl'
          }} 
        />
        <CustomCursor />
      </body>
    </html>
  );
}
