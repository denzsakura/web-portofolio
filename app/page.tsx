import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <section className="hero">
        <h1>
          Hi, I'm {profile.name}. {profile.tagline}
        </h1>
        <p className="lead">{profile.role} based in Bandung, Indonesia.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/projects/">
            See my projects
          </Link>
          <Link className="btn" href="/about/">
            About me
          </Link>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Selected work</h2>
          <Link href="/projects/" className="text-link">
            All projects
          </Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
