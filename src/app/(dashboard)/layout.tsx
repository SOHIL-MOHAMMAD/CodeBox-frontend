import Navbar from "../component/Navbar"; // Path check kar lena

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <div className="relative z-50">
         <Navbar />
      </div>
      <main className="flex-1 pl-20 min-h-screen relative z-0">
        {children}
      </main>
    </div>
  );
}