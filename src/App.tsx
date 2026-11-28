import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Index from "@/pages/Index";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Index />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
