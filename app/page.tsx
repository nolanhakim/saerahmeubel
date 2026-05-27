import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Collections from "./components/Collections";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-cream-bg dark:bg-zinc-950">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Story & Craftsmanship */}
        <About />

        {/* Curated Collections */}
        <Collections />

        {/* Interactive Products Showcase */}
        <Products />

        {/* Key Features/USPs */}
        <WhyChooseUs />

        {/* Customer Reviews */}
        <Testimonials />

        {/* Address, Location, WhatsApp Forms */}
        <Contact />
      </main>

      {/* Footer & Navigation quicklinks */}
      <Footer />
    </div>
  );
}
