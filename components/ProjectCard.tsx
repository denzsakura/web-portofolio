import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, image, tags, github, demo } = project;
  return (
    <article className="card">
      <Image
        src={image}
        alt={`Preview of ${title}`}
        width={800}
        height={500}
        className="card-img"
      />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {(github || demo) && (
          <div className="actions">
            {demo && (
              <a className="btn btn-primary" href={demo} target="_blank" rel="noopener noreferrer">
                Live demo
              </a>
            )}
            {github && (
              <a className="btn" href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
