import Navbar from "../component/Navbar"; // Path check kar lena

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white dark:bg-[#1a1a19]">
      <div className="relative z-50">
         <Navbar />
      </div>
     
      <main className="flex-1 w-full pb-16 md:pb-0 md:pl-20 relative z-0">
        {children}
      </main>
    </div>
  );
}