
'use client';

import { useState } from 'react';
import { CheckCircleIcon, ClockIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';

// ... (data arrays remain the same)
const aiServices = [
  { name: 'Rapid Prototyping' },
  { name: 'Scaffolded Apps/Websites' },
  { name: 'Model-Assisted Testing' },
  { name: 'Cost-Efficient Delivery' },
];

const handcraftedServices = [
  { name: 'Complex Architectures' },
  { name: 'Deep System Integrations' },
  { name: 'High Custom QA & Testing' },
  { name: 'Performance-Critical Needs' },
];

const detailedServices = [
    { title: 'Web Development', ai: 'AI-powered tools generate responsive layouts and components.', hand: 'Custom-coded frontend and backend for unique user experiences.', timeline: { ai: '1-3 Weeks', hand: '4-8 Weeks' }, sla: { ai: '99% Uptime', hand: '99.99% Uptime' } },
    { title: 'Software Development', ai: 'Automated code generation for standard features and APIs.', hand: 'Bespoke software built from the ground up to solve specific challenges.', timeline: { ai: '2-6 Weeks', hand: '3-6 Months' }, sla: { ai: 'Standard Support', hand: 'Dedicated Support Channel' } },
    { title: 'Networking', ai: 'AI-driven network monitoring and automated configuration.', hand: 'Custom network design and implementation for security and performance.', timeline: { ai: '1-2 Weeks', hand: '3-5 Weeks' }, sla: { ai: '24/7 Monitoring', hand: '24/7 Active Management' } },
];


interface ServiceLaneProps {
  title: string;
  description: string;
  services: Array<{ name: string }>;
  colorClass: string;
}

function ServiceLane({ title, description, services, colorClass }: ServiceLaneProps) {
  return (
    <div className={`p-8 rounded-lg ${colorClass} h-full`}>
      <h2 className="text-3xl font-bold text-light-primary-text dark:text-dark-primary-text">{title}</h2>
      <p className="mt-4 text-light-subtle-text dark:text-dark-subtle-text">{description}</p>
      <ul className="mt-6 space-y-4">
        {services.map((service) => (
          <li key={service.name} className="flex items-center">
            <CheckCircleIcon className="h-6 w-6 text-green-400 flex-shrink-0" />
            <span className="ml-3 text-light-primary-text dark:text-dark-primary-text">{service.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ServiceCardProps {
  title: string;
  ai: string;
  hand: string;
  timeline: { ai: string; hand: string; };
  sla: { ai: string; hand: string; };
  view: 'split' | 'ai' | 'hand';
}

function ServiceCard({ title, ai, hand, timeline, sla, view }: ServiceCardProps) {
    const showAI = view === 'split' || view === 'ai';
    const showHand = view === 'split' || view === 'hand';

    return (
        <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-light-primary-text dark:text-dark-primary-text mb-4">{title}</h3>
            <div className={`grid grid-cols-1 ${view === 'split' ? 'md:grid-cols-2' : ''} gap-6`}>
                {showAI && (
                    <div className="border border-cyan-500/50 p-4 rounded-lg">
                        <h4 className="text-lg font-semibold text-cyan-400">AI-Accelerated</h4>
                        <p className="mt-2 text-light-subtle-text dark:text-dark-subtle-text text-sm">{ai}</p>
                        <div className="mt-4 flex items-center text-xs text-gray-400">
                            <ClockIcon className="h-4 w-4 mr-2" />
                            Timeline: {timeline.ai}
                        </div>
                        <div className="mt-2 flex items-center text-xs text-gray-400">
                            <ShieldCheckIcon className="h-4 w-4 mr-2" />
                            SLA: {sla.ai}
                        </div>
                    </div>
                )}
                {showHand && (
                    <div className="border border-purple-500/50 p-4 rounded-lg">
                        <h4 className="text-lg font-semibold text-purple-400">Hand-Crafted</h4>
                        <p className="mt-2 text-light-subtle-text dark:text-dark-subtle-text text-sm">{hand}</p>
                        <div className="mt-4 flex items-center text-xs text-gray-400">
                            <ClockIcon className="h-4 w-4 mr-2" />
                            Timeline: {timeline.hand}
                        </div>
                        <div className="mt-2 flex items-center text-xs text-gray-400">
                            <ShieldCheckIcon className="h-4 w-4 mr-2" />
                            SLA: {sla.hand}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

interface UpsellCardProps {
  title: string;
  description: string;
}

function UpsellCard({ title, description }: UpsellCardProps) {
    return (
        <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold text-light-primary-text dark:text-dark-primary-text">{title}</h3>
            <p className="mt-4 text-gray-400">{description}</p>
            <button className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-light-primary-text dark:text-dark-primary-text font-bold py-2 px-4 rounded">
                Learn More
            </button>
        </div>
    )
}

export default function ServicesPage() {
  const [view, setView] = useState<'split' | 'ai' | 'hand'>('split'); // 'split', 'ai', 'hand'

  return (
    <div className="bg-light-primary-background dark:bg-dark-primary-background text-light-primary-text dark:text-dark-primary-text min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">Two Paths to Innovation</h1>
          <p className="text-xl mt-4 text-gray-400">Choose the engagement model that fits your needs.</p>
        </div>

        <div className="flex justify-center mb-12">
            <div className="flex rounded-lg bg-gray-800 p-1">
                <button onClick={() => setView('split')} className={`px-4 py-2 text-sm font-medium rounded-md ${view === 'split' ? 'bg-indigo-600 text-light-primary-text dark:text-dark-primary-text' : 'text-light-subtle-text dark:text-dark-subtle-text'}`}>Split View</button>
                <button onClick={() => setView('ai')} className={`px-4 py-2 text-sm font-medium rounded-md ${view === 'ai' ? 'bg-cyan-600 text-light-primary-text dark:text-dark-primary-text' : 'text-light-subtle-text dark:text-dark-subtle-text'}`}>AI-Accelerated</button>
                <button onClick={() => setView('hand')} className={`px-4 py-2 text-sm font-medium rounded-md ${view === 'hand' ? 'bg-purple-600 text-light-primary-text dark:text-dark-primary-text' : 'text-light-subtle-text dark:text-dark-subtle-text'}`}>Hand-Crafted</button>
            </div>
        </div>

        <div className={`grid grid-cols-1 ${view === 'split' ? 'md:grid-cols-2' : ''} gap-8`}>
          {(view === 'split' || view === 'ai') && (
            <ServiceLane
              title="AI-Accelerated Builds"
              description="Leverage AI for rapid development and cost-effective solutions. Ideal for startups, MVPs, and projects with clear constraints."
              services={aiServices}
              colorClass="bg-gray-900 border border-cyan-500"
            />
          )}
          {(view === 'split' || view === 'hand') && (
            <ServiceLane
              title="Hand-Crafted Engineering"
              description="For complex challenges that require deep expertise and custom solutions. Ideal for enterprise-grade systems and mission-critical applications."
              services={handcraftedServices}
              colorClass="bg-gray-900 border border-purple-500"
            />
          )}
        </div>

        <div className="mt-16">
            <h2 className="text-4xl font-bold text-center mb-8">Detailed Service Offerings</h2>
            <div className="space-y-8">
                {detailedServices.map(service => <ServiceCard key={service.title} {...service} view={view} />)}
            </div>
        </div>

        <div className="mt-24 text-center">
            <h2 className="text-4xl font-bold">Observability & Support Plans</h2>
            <p className="text-xl mt-4 text-gray-400 max-w-3xl mx-auto">Enhance your project with our comprehensive maintenance and support packages for peace of mind.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
                <UpsellCard title="Advanced Observability" description="Get deep insights into your application's performance with real-time monitoring, logging, and tracing." />
                <UpsellCard title="Premium Support" description="Dedicated account manager, priority support channels, and proactive system health checks." />
            </div>
        </div>
      </div>
    </div>
  );
}
