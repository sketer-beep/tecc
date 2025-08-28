
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import About from "@/components/About";
import GetInvolved from "@/components/GetInvolved";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Initiatives />
      <About />
      <GetInvolved />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
