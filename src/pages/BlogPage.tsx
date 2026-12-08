import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { BLOG_POSTS } from '../data/ecosystem';

export function BlogPage() {
  const [expandedSlug, setExpandedSlug] = useState<string>(BLOG_POSTS[0]!.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">Journal</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Notes on building better habits
        </h1>
        <p className="mt-4 text-base text-zinc-400 sm:text-lg">
          Product notes, engineering decisions, and philosophy from the Loving That Life studio.
        </p>

        <div className="mt-12 space-y-5">
          {BLOG_POSTS.map((post, idx) => {
            const isOpen = expandedSlug === post.slug;
            return (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#121217]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedSlug(isOpen ? '' : post.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-400">
                      <span className="rounded-full bg-teal-400/15 px-2.5 py-0.5 text-teal-300">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-2.5 text-xl font-bold text-white sm:text-2xl">{post.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t border-white/8 px-6 py-6 text-sm leading-relaxed text-zinc-300 sm:px-7">
                        {post.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
