import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuBoard } from "@/components/MenuBoard";
import { Navbar } from "@/components/Navbar";
import { OrderButton } from "@/components/OrderButton";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <MenuBoard />
        <About />
        <Visit />
      </main>
      <Footer />
      <OrderButton />
    </>
  );
}
