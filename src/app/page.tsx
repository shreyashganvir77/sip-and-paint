import Hero from "@/components/Hero";
import EventDetails from "@/components/EventDetails";
import RegisterForm from "@/components/RegisterForm";
import FutureEvents from "@/components/FutureEvents";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <EventDetails />
      <RegisterForm />
      <FutureEvents />
      <Gallery />
      <Footer />
    </main>
  );
}
