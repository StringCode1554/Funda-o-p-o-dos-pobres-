import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-foreground antialiased">
      <Navbar />
      <main className="flex-1 pt-14 md:pt-0">
        {children}
      </main>
      <Footer />
    </div>
  );
}
