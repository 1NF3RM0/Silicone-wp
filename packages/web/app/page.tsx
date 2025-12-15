
import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { NarrativeSection } from '@/src/components/NarrativeSection';

const HeroScene = lazy(() =>
  import('@/src/components/features/HeroScene').then(({ HeroScene }) => ({
    default: HeroScene,
  }))
);

const narrativeSections = [
  {
    title: 'Human Insight. AI Acceleration.',
    content: 'We blend the precision of human expertise with the unparalleled speed of artificial intelligence to craft intelligent software solutions.',
  },
  {
    title: 'Engineered by Experts. Accelerated by AI.',
    content: 'Our seasoned engineers provide architectural oversight, security, and quality assurance, while AI handles the heavy lifting of code generation and rigorous testing.',
  },
  {
    title: 'Transparent by Design.',
    content: 'Every project is built with clarity. We openly delineate AI-accelerated components from hand-architected elements, ensuring you always understand our process.',
  },
  {
    title: 'Quality as a Mandate.',
    content: 'From concept to deployment, every line of code undergoes meticulous review, static analysis, and comprehensive testing to guarantee superior quality and reliability.',
  },
  {
    title: 'Built for Tomorrow.',
    content: 'We deliver maintainable solutions, not technical debt. Our AI-assisted code is refactored and structured by experts for long-term readability and scalability.',
  },
];



export default function HomePage() {
  return (
    <>
      <Suspense fallback={<div className="absolute top-0 left-0 w-full h-screen bg-black -z-10" />}>
        <HeroScene />
      </Suspense>
      <div className="relative z-10 text-light-primary-text dark:text-dark-primary-text">
        <div className="h-screen flex flex-col justify-center items-center">
          <h1 className="text-6xl font-bold text-light-primary-text">Code, Accelerated.</h1>
          <p className="text-2xl mt-4 text-light-subtle-text">Intelligent software solutions for a new era.</p>
        </div>

        {/* New Call to Action Section */}
        <div className="h-screen flex flex-col justify-center items-center bg-light-primary-background dark:bg-dark-primary-background p-8">
          <h2 className="text-5xl font-bold text-light-primary-text dark:text-dark-primary-text mb-6 text-center">Unlock Your Project's Full Potential</h2>
          <p className="text-xl text-light-subtle-text dark:text-dark-subtle-text max-w-3xl text-center mb-10">
            Explore our comprehensive services and see how our unique blend of human insight and AI acceleration can deliver unparalleled results for your business.
          </p>
          <div className="flex space-x-6">
            <a
              href="/services"
              className="px-10 py-5 bg-light-accent-blue dark:bg-dark-accent-blue text-light-primary-text dark:text-dark-primary-text text-xl font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-lg"
            >
              Our Services
            </a>
            <a
              href="/case-studies"
              className="px-10 py-5 border-2 border-light-accent-blue dark:border-dark-accent-blue text-light-accent-blue dark:text-dark-accent-blue text-xl font-semibold rounded-full hover:bg-light-accent-blue dark:hover:bg-dark-accent-blue hover:text-light-primary-text dark:hover:text-dark-primary-text transition-colors duration-300 shadow-lg"
            >
              View Case Studies
            </a>
          </div>
        </div>

        {narrativeSections.map((section, index) => (
          <div key={index} className="h-screen flex flex-col justify-center items-center">
            <NarrativeSection title={section.title} content={section.content} />
          </div>
        ))}

        <div className="h-screen flex flex-col justify-center items-center bg-light-primary-background dark:bg-dark-primary-background">
          <h2 className="text-5xl font-bold text-light-accent-blue dark:text-dark-accent-blue mb-6">Ready to Transform Your Vision?</h2>
          <p className="text-xl text-light-subtle-text dark:text-dark-subtle-text max-w-2xl text-center mb-8">
            Discover how Silicone Innovations can accelerate your development cycle and deliver robust, scalable, and secure software solutions.
          </p>
          <a
            href="/contact"
            className="px-8 py-4 bg-light-accent-blue dark:bg-dark-accent-blue text-light-primary-text dark:text-dark-primary-text text-lg font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </>
  );
}
