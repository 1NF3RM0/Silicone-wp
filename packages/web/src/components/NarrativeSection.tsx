'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface NarrativeSectionProps {
  title: string;
  content: string;
}

export function NarrativeSection({ title, content }: NarrativeSectionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);

  return (
    <motion.div ref={ref} style={{ opacity }} className="text-center p-8">
      <h2 className="text-4xl font-bold text-light-primary-text dark:text-dark-primary-text">{title}</h2>
      <p className="text-xl text-light-subtle-text dark:text-dark-subtle-text mt-4">{content}</p>
    </motion.div>
  );
}
