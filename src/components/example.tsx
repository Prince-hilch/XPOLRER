'use client';

import { motion } from 'framer-motion';

interface ExampleComponentProps {
  title?: string;
  description?: string;
}

export function ExampleComponent({
  title = 'Example Component',
  description = 'This is an example component built with shadcn/ui and Framer Motion',
}: ExampleComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950"
    >
      <h3 className="font-semibold text-slate-900 dark:text-slate-50">
        {title}
      </h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}
