import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import DogsSection from "@/components/DogsSection";
import Facilities from "@/components/Facilities";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { InstagramFeed } from "./components/InstagramFeed";
import Members from "./components/Members";

export default function App() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DogsSection />
        <Facilities />
        <Location />
        <Testimonials />
        <InstagramFeed />
        <ContactForm />
        <Members />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
