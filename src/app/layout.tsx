import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./component/Navbar";

export const metadata: Metadata = {
  title: "CodeBox",
  description: "CodeBox is an AI code snippet manager", 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full bg-[#E8EDDF] text-[#242423] flex">
        <Navbar />
        
        <main className="flex-1 pl-20 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}