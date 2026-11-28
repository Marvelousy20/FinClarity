import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content" className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
