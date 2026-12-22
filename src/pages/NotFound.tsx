import { useLocation } from "react-router-dom";
import { Reveal } from "@/components/ui/Reveal";

const NotFound = () => {
  const location = useLocation();

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <Reveal>
        <h1 className="font-display text-6xl md:text-8xl font-normal mb-4 tracking-[-0.03em]">
          404
        </h1>
        <p className="text-sub text-lg mb-8">Not found</p>
        <p className="text-muted text-sm mb-10 max-w-md">
          The page at <span className="font-mono text-bone">{location.pathname}</span> doesn't exist.
        </p>
        <a
          href="#intro"
          className="link"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Back to work
        </a>
      </Reveal>
    </section>
  );
};

export default NotFound;
