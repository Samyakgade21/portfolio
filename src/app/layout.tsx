import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

// Custom cursor — client-only, no SSR needed
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });

export const metadata: Metadata = {
  title: "Samyak Gade — Supply Chain & Tech Professional",
  description:
    "Portfolio of Samyak Gade — M.Sc. International Logistics & SCM student at ISM Hamburg, B.Tech Computer Science. Supply chain operations, data automation, and Python.",
  keywords: ["Samyak Gade", "supply chain", "logistics", "ISM Hamburg", "Python", "procurement", "internship Hamburg"],
  openGraph: {
    title: "Samyak Gade — Supply Chain & Tech Professional",
    description: "M.Sc. International Logistics & SCM (ISM Hamburg) + B.Tech CS. Open to internships in the DACH region.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
