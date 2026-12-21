import { MobileWorks } from "@/components/works-strip";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { ImageBand } from "@/components/image-band";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";
import { Blog } from "@/components/blog";
import { Contact } from "@/components/contact";
export default function Home() {
  return (
    <main>
      <Hero />
      <MobileWorks />
      <div className="home-content">
        <Manifesto />
        <Services />
        <Process />
        <ImageBand>
          <Pricing />
        </ImageBand>
        <Testimonials />
        <Blog />
        <Contact />
      </div>
    </main>
  );
}
