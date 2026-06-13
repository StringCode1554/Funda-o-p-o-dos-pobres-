import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background relative selection:bg-primary/20 selection:text-primary">
      <Navbar />
      {/* Mobile top padding for fixed header, desktop has no padding (hero handles it) */}
      <main className="flex-1 pt-14 md:pt-0">
        {children}
      </main>
      <Footer />
    </div>
  );
}
