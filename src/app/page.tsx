'use client';

import { motion } from 'framer-motion';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">
      <motion.main
        className="w-full max-w-2xl space-y-8 rounded-lg border border-slate-700 bg-slate-800 p-8 shadow-2xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="text-4xl font-bold text-white">
            Welcome to Next.js 14
          </h1>
          <p className="text-lg text-slate-300">
            Your project is bootstrapped with Next.js, Tailwind CSS, shadcn/ui,
            and Framer Motion.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="space-y-3"
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-xl font-semibold text-white">Stack:</h2>
          <ul className="space-y-2 text-slate-300">
            <motion.li
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Next.js 14+ with App Router
            </motion.li>
            <motion.li
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              TypeScript for type safety
            </motion.li>
            <motion.li
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Tailwind CSS for styling
            </motion.li>
            <motion.li
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              shadcn/ui for components
            </motion.li>
            <motion.li
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Framer Motion for animations
            </motion.li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Getting Started:</h2>
          <ol className="space-y-2 text-slate-300">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 font-semibold">
                1
              </span>
              <span>
                Edit{' '}
                <code className="rounded bg-slate-700 px-2 py-1 font-mono text-sm">
                  src/app/page.tsx
                </code>{' '}
                to customize
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 font-semibold">
                2
              </span>
              <span>
                Add components in{' '}
                <code className="rounded bg-slate-700 px-2 py-1 font-mono text-sm">
                  src/components
                </code>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 font-semibold">
                3
              </span>
              <span>Save and see changes live</span>
            </li>
          </ol>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Next.js Docs
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-300 transition hover:bg-slate-700"
          >
            Tailwind Docs
          </a>
        </motion.div>
      </motion.main>
    </div>
  );
}
