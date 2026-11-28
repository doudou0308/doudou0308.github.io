import { ArrowUpRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import PageTransition from '../../components/PageTransition';
import { siteConfig } from '../../siteConfig';
import ProjectsBoard from './ProjectsBoard';

export const metadata = {
  title: `项目 | ${siteConfig.title}`,
  description: 'Asympt 的公开项目，涵盖学习应用、开发工具和网页实验。',
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <PageTransition>
        <main className="mx-auto mt-20 w-full max-w-6xl px-4 pb-16 sm:mt-28 sm:px-6 lg:px-10">
          <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">项目</h1>
              <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300">浏览公开的学习应用、开发工具和网页实验。</p>
            </div>
            <a href={siteConfig.social.github + '?tab=repositories'} className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-300">
              查看全部 GitHub 仓库 <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </header>
          <ProjectsBoard />
        </main>
      </PageTransition>
    </>
  );
}
