import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Stacks from "@/components/sections/Stacks";
import Products from "@/components/sections/Products";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import Download from "@/components/sections/Download";
import Changelog from "@/components/sections/Changelog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Stacks />
      <Products />
      <Features />
      <HowItWorks />
      <Download />
      <Changelog />
      <Footer />
    </main>
  );
}
