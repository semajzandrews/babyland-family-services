import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Origin from "./components/Origin";
import Services from "./components/Services";
import Quilt from "./components/Quilt";
import Mission from "./components/Mission";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Origin />
      <Services />
      <Quilt />
      <Mission />
      <Visit />
      <Footer />
    </main>
  );
}
