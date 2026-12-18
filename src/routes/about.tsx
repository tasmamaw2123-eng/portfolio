import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, Code2, GraduationCap } from "lucide-react";
import { Portrait } from "@/components/portfolio/shell";
import { Button } from "@/components/ui/button";
import { skills, pageHead, university, expectedGraduation } from "@/lib/portfolio";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About",
      "Meet Tigst Asmamaw, a Software Engineering student interested in web development, software quality, security, and AI.",
    ),
  component: About,
});
const skillLevels: Record<string, number> = {
  Languages: 90,
  "Frameworks & mobile": 85,
  "AI & machine learning": 80,
  "Databases & backend": 85,
  "Developer tools": 90,
};

function About() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <span className="eyebrow">A LITTLE ABOUT ME</span>
        <h1>
          Curiosity drives me.
          <br />
          <span className="muted-heading">Code is how I explore.</span>
        </h1>
      </div>
      <section className="about-layout">
        <div className="about-portrait">
          <Portrait large />
          <span className="portrait-caption">TIGST ASMAMAW · ETHIOPIA</span>
        </div>
        <div className="about-copy">
          <h2>
            Hi, I’m Tigst<span className="text-primary">.</span>
          </h2>
          <p>
            I am a fourth-year Software Engineering student at {university}, expecting to graduate
            in {expectedGraduation}. I am interested in building useful web and mobile applications,
            with a particular focus on React and PHP/Laravel. I am also developing practical
            foundations in software testing, cybersecurity, and AI.
          </p>
          <p>
            My current project work includes an Online Department Voting Management System built
            with Java Swing and MySQL, and a Personal Budget Tracker concept. I enjoy breaking
            problems into manageable steps, learning new tools, and improving my work through
            testing and feedback.
          </p>
          <p>
            My goal is to grow into a reliable software engineer who builds secure, usable, and
            maintainable software. I am preparing for internship opportunities where I can learn
            from experienced developers and contribute to real projects.
          </p>
          <Button asChild>
            <Link to="/cv">
              Explore my CV <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="values-row">
        <div>
          <GraduationCap />
          <h3>Learning with purpose</h3>
          <p>
            B.Sc. Software Engineering
            <br />
            Mekdela Amba University · Expected graduation 2028
          </p>
        </div>
        <div>
          <Code2 />
          <h3>Building for people</h3>
          <p>
            Accessible AI, thoughtful interfaces,
            <br />
            and practical everyday solutions.
          </p>
        </div>
        <div>
          <Heart />
          <h3>Sharing what I know</h3>
          <p>
            Volunteer coding and digital skills trainer
            <br />
            for primary and high school students.
          </p>
        </div>
      </section>
      <section className="skills-section">
        <span className="eyebrow">MY TOOLKIT</span>
        <h2>
          Skills & technologies<span className="text-primary">.</span>
        </h2>
        <p className="toolkit-label">Skill levels &middot; self-assessed</p>
        <div className="skills-table">
          {skills.map(([category, ...items], index) => (
            <div className={`skill-row skill-tone-${index}`} key={category}>
              <div className="skill-category">
                <h3>{category}</h3>
                <span>{skillLevels[category ?? ""] ?? 85}%</span>
                <progress
                  aria-label={`${category} skill level`}
                  value={skillLevels[category ?? ""] ?? 85}
                  max={100}
                />
              </div>
              <div className="stack-tags">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
