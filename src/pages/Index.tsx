import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Projects } from "@/components/Projects";
import { Expertise } from "@/components/Expertise";
import { Writing } from "@/components/Writing";
import { Experience } from "@/components/Experience";
import { WorkWithMe } from "@/components/WorkWithMe";
import { Contact } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";

const Index = () => {
  return (
    <div className="dark min-h-screen bg-background text-foreground relative">
      <CursorGlow />
      <Navigation />
      <Hero />
      <Marquee />
      <About />
      <Achievements />
      <Projects />
      <Expertise />
      <Writing />
      <Experience />
      <WorkWithMe />
      <Contact />
    </div>
  );
};

export default Index;
