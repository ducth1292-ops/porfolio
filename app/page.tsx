import SiteHeader from "@/components/layout/site-header"
import Footer from "@/components/layout/footer"
import Cursor from "@/components/ui/cursor"
import Marquee from "@/components/ui/marquee"
import Preloader from "@/components/ui/preloader"
import SmoothScroll from "@/components/ui/smooth-scroll"
import About from "@/components/sections/about"
import Contact from "@/components/sections/contact"
import Hero from "@/components/sections/hero"
import Process from "@/components/sections/process"
import Services from "@/components/sections/services"
import Work from "@/components/sections/work"
import { skills } from "@/lib/content"

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <SiteHeader />

      <main>
        <Hero />
        <About />

        <div className="skills-strip" aria-hidden="true">
          <Marquee items={skills} speed={30} />
          <Marquee items={skills} speed={42} reverse outline />
        </div>

        <Services />
        <Work />
        <Process />
        <Contact />
      </main>

      <Footer />

      <div className="grain" aria-hidden="true" />
    </>
  )
}
