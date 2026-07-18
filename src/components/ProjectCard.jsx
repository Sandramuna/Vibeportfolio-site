import { ArrowUpRight, Github } from 'lucide-react';

function ProjectCard({ project }) {
  return (
    <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-soft">
      <div className="mb-5 h-36 rounded-2xl border border-dashed border-black/10 bg-black/[0.02]" aria-label="Project preview placeholder" />
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-black">{project.name}</h3>
          <p className="text-sm leading-7 text-black/70">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technology.map((item) => (
            <span key={item} className="rounded-full border border-black/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-black/70">
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={project.github} className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-accent">
            <Github size={16} /> GitHub
          </a>
          <a href={project.demo} className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-accent">
            <ArrowUpRight size={16} /> Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
