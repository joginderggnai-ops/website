import Hero from "@/components/Hero";
import FeaturesGrid from "@/components/FeaturesGrid";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <FeaturesGrid />
      <ContactForm />
    </main>
  );
}
