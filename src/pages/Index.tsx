import Hero from "@/components/portfolio/Hero";
import Work from "@/components/portfolio/Work";
import Tools from "@/components/portfolio/Tools";
import { Education, Experience } from "@/components/portfolio/Experience";
import Research from "@/components/portfolio/Research";
import Credentials from "@/components/portfolio/Credentials";
import Contact from "@/components/portfolio/Contact";

const Index = () => (
  <>
    <Hero id="intro" />
    <Work id="work" />
    <Tools id="tools" />
    <Experience id="experience" />
    <Education id="education" />
    <Research id="research" />
    <Credentials id="credentials" />
    <Contact id="contact" />
  </>
);

export default Index;
