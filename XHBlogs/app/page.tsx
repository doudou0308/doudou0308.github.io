import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import DailyBriefing from '../components/DailyBriefing';
import LatestChatterCarousel from '../components/LatestChatterCarousel';
import Navbar from '../components/Navbar';
import PageTransition from '../components/PageTransition';
import ProfileCard from '../components/ProfileCard';
import ProjectCard from '../components/ProjectCard';
import SearchBar from '../components/SearchBar';
import { albums } from '../data/albums';
import { projectsData } from '../data/projects';
import { siteConfig } from '../siteConfig';

const dateFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });

function readEntries(directory: 'posts' | 'chatters') {
  const contentDirectory = path.join(process.cwd(), directory);
  if (!fs.existsSync(contentDirectory)) return [];

  return fs.readdirSync(contentDirectory)
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const { data, content } = matter(fs.readFileSync(path.join(contentDirectory, file), 'utf8'));
      const date = new Date(data.date || 0);
      const timestamp = Number.isFinite(date.getTime()) ? date.getTime() : 0;
      return {
        slug: file.slice(0, -3),
        title: String(data.title || '无标题'),
        description: String(data.description || (directory === 'chatters' ? content.trim().slice(0, 60) : '')),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        cover: String(data.cover || siteConfig.defaultPostCover),
        date: timestamp ? date.toISOString() : '',
        formattedDate: timestamp ? dateFormatter.format(date) : '',
        timestamp,
      };
    })
    .sort((a, b) => b.timestamp - a.timestamp || b.slug.localeCompare(a.slug));
}

export default function Home() {
  const posts = readEntries('posts');
  const chatters = readEntries('chatters');
  const featuredProjects = projectsData.filter(project => project.featured);
  const latestAlbum = albums[0];

  return (
    <>
      <Navbar />
      <PageTransition>
        <main className="mx-auto mt-12 flex w-full max-w-6xl flex-col gap-9 px-4 pb-14 sm:mt-28 sm:gap-12 sm:px-6 lg:px-10">
          <ProfileCard />

          <section aria-labelledby="featured-projects">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 id="featured-projects" className="text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">开源仓库</h2>
              <Link href="/projects" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-300">
                全部项目 <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map(project => <ProjectCard key={project.id} project={project} />)}
            </div>
          </section>

          {posts.length > 0 && (
            <section aria-labelledby="latest-posts">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 id="latest-posts" className="text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">最近文章</h2>
                <Link href="/timeline" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-300">
                  文章归档 <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
              <SearchBar posts={posts.map(({ slug, title, description, tags }) => ({ slug, title, description, tags }))} />
              <ul className="divide-y divide-slate-900/10 overflow-hidden rounded-3xl border border-white/70 bg-white/65 backdrop-blur-md dark:divide-white/10 dark:border-white/10 dark:bg-slate-900/75">
                {posts.slice(0, 5).map(post => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-indigo-100/65 sm:px-6 dark:hover:bg-indigo-500/10">
                      <div className="min-w-0">
                        {post.date && <time dateTime={post.date} className="font-mono text-xs text-slate-600 dark:text-slate-400">{post.formattedDate}</time>}
                        <h3 className="mt-1 text-base font-bold text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">{post.title}</h3>
                        {post.description && <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">{post.description}</p>}
                      </div>
                      <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-indigo-700 dark:text-indigo-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(chatters.length > 0 || latestAlbum) && (
            <div className="grid gap-4 md:grid-cols-2">
              {chatters.length > 0 && <LatestChatterCarousel chatters={chatters.slice(0, 5)} />}
              {latestAlbum && (
                <Link href="/photowall" className="relative isolate flex min-h-52 items-end overflow-hidden rounded-3xl bg-slate-900 p-6 text-white">
                  <img src={latestAlbum.cover} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
                  <div>
                    <h2 className="text-xl font-bold">{latestAlbum.title}</h2>
                    <p className="mt-1 text-sm">{latestAlbum.description}</p>
                  </div>
                </Link>
              )}
            </div>
          )}

          <DailyBriefing />
        </main>
      </PageTransition>
    </>
  );
}
