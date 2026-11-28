"use client";

import { useState } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from '../../components/ProjectCard';
import { projectCategories, projectsData } from '../../data/projects';

const categories = ['全部', ...projectCategories] as const;
type Filter = typeof categories[number];

export default function ProjectsBoard() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Filter>('全部');
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = projectsData.filter(project =>
    (category === '全部' || project.category === category)
    && [project.name, project.description, project.category, ...project.tags]
      .some(value => value.toLowerCase().includes(normalizedQuery))
  );

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div role="group" aria-label="项目分类" className="flex flex-wrap gap-2">
          {categories.map(option => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
              className={`min-h-10 rounded-full border px-4 text-sm font-bold transition-colors ${category === option
                ? 'border-indigo-700 bg-indigo-700 text-white dark:border-indigo-300 dark:bg-indigo-300 dark:text-slate-950'
                : 'border-white/80 bg-white/65 text-slate-800 hover:border-indigo-400 dark:border-white/10 dark:bg-slate-900/75 dark:text-slate-100'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <label className="relative block w-full md:w-72">
          <span className="sr-only">搜索项目</span>
          <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
          <input type="search" placeholder="搜索名称、描述或技术栈" value={query} onChange={event => setQuery(event.target.value)} className="w-full rounded-xl border border-white/80 bg-white/80 py-2.5 pl-10 pr-3 text-sm text-slate-950 placeholder-slate-600 dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-400" />
        </label>
      </div>
      <h2 className="sr-only">项目列表</h2>
      <p aria-live="polite" className="sr-only">{filtered.length} 个项目</p>
      {filtered.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <p className="rounded-2xl border border-white/70 bg-white/60 px-5 py-8 text-slate-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200">没有找到匹配的项目，试试其他关键词或分类。</p>
      )}
    </>
  );
}
