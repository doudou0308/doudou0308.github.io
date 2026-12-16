import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';

export default function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.id}`;

  return (
    <article aria-labelledby={titleId} className="flex h-full flex-col rounded-3xl border border-white/70 bg-white/65 p-5 shadow-sm backdrop-blur-md transition-colors hover:border-indigo-300/70 sm:p-6 dark:border-white/10 dark:bg-slate-900/75 dark:hover:border-indigo-500/45">
      <p className="mb-3 text-xs font-bold text-indigo-700 dark:text-indigo-300">{project.category}</p>
      <h3 id={titleId} className="text-lg font-bold leading-snug text-slate-950 sm:text-xl dark:text-white">{project.name}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{project.description}</p>
      <ul aria-label="技术与主题" className="mb-5 mt-4 flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <li key={tag} className="rounded-md bg-slate-900/5 px-2 py-1 font-sans text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200">{tag}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-900/10 pt-4 text-sm font-bold dark:border-white/10">
        <a href={project.githubUrl} aria-label={`查看 ${project.name} 的 GitHub 仓库`} className="inline-flex items-center gap-1 text-indigo-700 hover:underline dark:text-indigo-300">
          GitHub <ArrowUpRight aria-hidden="true" size={15} />
        </a>
        {project.release && (
          <a
            href={project.release.url}
            aria-label={`查看 ${project.name} ${project.release.version} 的发布说明与下载`}
            className="text-indigo-700 hover:underline dark:text-indigo-300"
          >
            {project.release.version} 发布页
          </a>
        )}
        {project.guide && (
          <a href={project.guide.url} className="text-slate-700 hover:underline dark:text-slate-200">{project.guide.label}</a>
        )}
      </div>
    </article>
  );
}
