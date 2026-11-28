import Hero from "@/components/portfolio/Hero";
import Work from "@/components/portfolio/Work";
import Research from "@/components/portfolio/Research";
import Credentials from "@/components/portfolio/Credentials";
import Contact from "@/components/portfolio/Contact";

const Index = () => {
  return (
    <>
      <Hero id="intro" />
      <Work id="work" />
      <Research id="research" />
      <Credentials id="credentials" />
      <Contact id="contact" />
    </>
  );
};

export default Index;
