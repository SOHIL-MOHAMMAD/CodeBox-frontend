import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "CodeBox",
  description: "AI code snippet manager", 
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full bg-[#E8EDDF] text-[#242423] dark:bg-[#1a1a1a] dark:text-[#E8EDDF] transition-colors duration-300">
       <AuthProvider>
          {children} 
       </AuthProvider>
      </body>
    </html>
  );
}