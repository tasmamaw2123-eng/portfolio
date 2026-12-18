import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Code2,
  Smartphone,
  BrainCircuit,
  Terminal,
  Github,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/portfolio/project-card";
import { projects, pageHead, portraitImages, name, university } from "@/lib/portfolio";

const portrait = {
  url: portraitImages.hero,
};

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Tigst Asmamaw · Software Engineering Student",
      "Tigst Asmamaw is a Software Engineering student at Mekdela Amba University interested in web development, software testing, security, and AI. Explore her portfolio, projects, and CV.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-art"
          src={portrait.url}
          alt="Tigst Asmamaw profile avatar"
          width={721}
          height={1280}
          fetchPriority="high"
        />
        <div className="hero-veil" />
        <div className="hero-content">
          <span className="eyebrow availability">
            <span className="status-dot" /> AVAILABLE FOR INTERNSHIPS & COLLABORATIONS
          </span>
          <p className="hero-intro">
            Hello, I’m Tigst <span className="wave">✳</span>
          </p>
          <h1>
            Tigst Asmamaw<span className="text-primary">.</span>
          </h1>
          <p className="hero-role">
            Software Engineering student.
            <br />
            <em>Web developer in progress.</em>
          </p>
          <p className="hero-description">
            I build practical software projects while growing my skills in
            <br />web development, mobile apps, AI, testing, and security.
          </p>
          <div className="hero-buttons">
            <Button asChild>
              <Link to="/projects">
                Explore my work <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/cv">
                View my CV <ArrowDownRight />
              </Link>
            </Button>
          </div>
          <div className="hero-location">
            <MapPin size={13} /> Based in Ethiopia <span>·</span> Building for the world
          </div>
        </div>
      </section>
      <section className="expertise-strip">
        <span>THINGS I LOVE BUILDING</span>
        <div className="expertise-items">
          <div>
            <Code2 />
            Full-stack development
          </div>
          <div>
            <Smartphone />
            Mobile applications
          </div>
          <div>
            <BrainCircuit />
            AI & machine learning
          </div>
          <div>
            <Terminal />
            Thoughtful solutions
          </div>
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FEW THINGS I’VE BUILT</span>
            <h2>
              Selected projects<span>.</span>
            </h2>
          </div>
          <Link to="/projects">
            View all projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="project-grid">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
        </div>
      </section>
      <section className="home-about">
        <div>
          <span className="eyebrow">MORE THAN JUST CODE</span>
          <h2>
            A problem solver.
            <br />A lifelong learner.
          </h2>
        </div>
        <div>
          <p>
            I’m a fourth-year Software Engineering student at {university}, expecting to graduate in
            2028. I’m especially interested in React and PHP/Laravel web development, while also
            developing my knowledge of software testing and cybersecurity.
          </p>
          <Link to="/about">
            Get to know me <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="home-cta">
        <h2>Have something in mind?</h2>
        <Button variant="outline" asChild>
          <Link to="/contact">
            Let’s build it together <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </>
  );
}
