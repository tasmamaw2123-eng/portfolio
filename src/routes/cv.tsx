import { createFileRoute } from "@tanstack/react-router";
import { Save, MapPin, Mail, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { email, github, name, university, expectedGraduation, skills, languages, projects, pageHead } from "@/lib/portfolio";

export const Route = createFileRoute("/cv")({
  head: () =>
    pageHead(
      "CV",
      `${name} — Software Engineering student at ${university}. Education, skills, and selected projects.`,
    ),
  component: CV,
});

function CV() {
  return (
    <div className="page-container cv-page">
      <div className="section-heading no-print">
        <div>
          <span className="eyebrow">PROFILE &amp; EXPERIENCE</span>
          <h1>Professional CV<span className="text-primary">.</span></h1>
        </div>
        <Button onClick={() => window.print()}><Save /> Save / Print as PDF</Button>
      </div>

      <article className="cv-document">
        <header className="cv-header">
          <div className="cv-photo-wrap">
            <img className="cv-photo" src="/images/tigst-avatar.png" alt={`${name} profile`} />
          </div>
          <div className="cv-headline">
            <h2>{name}</h2>
            <p>Software Engineering Student · Aspiring Web Developer</p>
            <div className="cv-contacts">
              <span className="cv-badge"><MapPin /> Ethiopia</span>
              <a className="cv-badge" href={github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
              {email !== "your-email@example.com" && <a className="cv-badge" href={`mailto:${email}`}><Mail /> {email}</a>}
            </div>
          </div>
        </header>

        <section>
          <h3>PROFILE</h3>
          <p>
            Fourth-year Software Engineering student interested in developing practical,
            user-focused software. Currently strengthening skills in React, PHP/Laravel,
            Java, databases, software testing, and web security. Seeking an internship
            where I can contribute, learn from experienced engineers, and gain practical
            software development experience.
          </p>
        </section>

        <section>
          <h3>EDUCATION</h3>
          <div className="cv-entry">
            <div>
              <h4>{university}</h4>
              <p>Bachelor of Science in Software Engineering</p>
            </div>
            <span>Current student<br />Expected graduation: {expectedGraduation}</span>
          </div>
        </section>

        <section>
          <h3>SKILLS</h3>
          {skills.map(([category, ...items]) => (
            <p key={category}><strong>{category}: </strong>{items.join(", ")}</p>
          ))}
        </section>

        <section>
          <h3>PROJECTS</h3>
          {projects.map((project) => (
            <div className="cv-project" key={project.id}>
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <span>{project.stack.join(" · ")} · {project.status}</span>
            </div>
          ))}
        </section>

        <section>
          <h3>LANGUAGES</h3>
          <p>{languages.join(" · ")}</p>
        </section>

        <section>
          <h3>CAREER INTERESTS</h3>
          <p>Web Development · React · PHP/Laravel · Software Testing · Cybersecurity · AI</p>
        </section>
      </article>
    </div>
  );
}
