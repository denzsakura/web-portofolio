import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: `Projects | ${profile.name}` };

export default function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="lead">Things I've built, with code and live demos where available.</p>
      <div className="grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
