export type Project = {
  title: string;
  description: string;
  image: string; // file inside /public
  tags: string[];
  github?: string; // optional: button hidden when missing
  demo?: string; // optional: button hidden when missing
  featured?: boolean; // shown on the home page
};

export const projects: Project[] = [
  {
    title: "Home Assistant Monitor",
    description:
      "A flutter app for monitoring and interacting with home assistant entities.",
    image: "/projects/ham.png",
    tags: ["Flutter", "ShadcnUI", "SQLite"],
    github: "https://github.com/denzsakura/ha-monitor",
    featured: true,
  },
];
