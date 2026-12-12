import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../siteConfig';
import ThemeToggleBlock from './ThemeToggleBlock';

export default function ProfileCard() {
  return (
    <section aria-labelledby="profile-title" className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-linear-to-br from-white via-indigo-50 to-violet-100 p-6 shadow-lg sm:p-10 dark:border-white/10 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900">
      <div className="absolute right-5 top-5 sm:right-7 sm:top-7"><ThemeToggleBlock /></div>
      <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto] sm:gap-12 sm:pr-12">
        <div>
          <p className="mb-4 text-sm font-bold text-indigo-700 dark:text-indigo-200">{siteConfig.title}</p>
          <h1 id="profile-title" className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            你好，我是 Asympt
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 dark:text-slate-200">
            {siteConfig.bio}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold">
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-700 px-4 text-white transition-colors hover:bg-indigo-800 dark:bg-indigo-300 dark:text-slate-950 dark:hover:bg-indigo-200">
              浏览项目 <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/about" className="inline-flex min-h-11 items-center rounded-xl px-3 text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:decoration-current dark:text-indigo-200">
              关于我
            </Link>
            <a href={siteConfig.social.github} className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-slate-700/20 bg-white/60 px-4 text-slate-800 transition-colors hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/15">
              GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
        <img src={siteConfig.avatarUrl} alt="" width={112} height={112} className="hidden size-28 rounded-3xl border-4 border-white/80 object-cover shadow-md sm:block dark:border-white/15" />
      </div>
    </section>
  );
}
