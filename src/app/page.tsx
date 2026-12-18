import EnquiryChat from "@/components/EnquiryChat";
import VideoIntro from "@/components/VideoIntro";
import MotionProvider from "@/components/MotionProvider";
import ScrollReveal from "@/components/ScrollReveal";
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import CtaBanner from '@/components/CtaBanner';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

export default function HomePage() {
  return (
    <VideoIntro><MotionProvider><div className="min-h-screen"><ScrollReveal />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <EnquiryChat />
    </div></MotionProvider></VideoIntro>
  );
}


