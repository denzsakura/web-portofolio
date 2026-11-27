import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: `About | ${profile.name}` };

export default function About() {
  return (
    <section className="prose">
      <h1>About me</h1>
      {profile.about.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      <h2>Skills</h2>
      <ul className="tags tags-lg">
        {profile.skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h2>Get in touch</h2>
      <p>
        Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>, or find me on{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a> and{" "}
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
      </p>
    </section>
  );
}
