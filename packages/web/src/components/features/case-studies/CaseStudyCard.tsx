
import React from 'react';
import { CaseStudy } from '@/src/lib/case-studies-data';

interface CaseStudyCardProps {
  study: CaseStudy;
}

const KpiHighlight: React.FC<{ metric: string; value: string }> = ({ metric, value }) => (
  <div className="bg-indigo-50 p-4 rounded-lg text-center">
    <p className="text-2xl font-bold text-indigo-600">{value}</p>
    <p className="text-sm text-gray-600">{metric}</p>
  </div>
);

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8 border border-gray-200">
      <div className="p-8">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-indigo-600">{study.industry} - {study.complexity}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{study.title}</h3>
            <p className="text-lg font-semibold text-gray-700">{study.client}</p>
          </div>
          <span className="text-xs font-semibold uppercase px-3 py-1 bg-gray-100 text-gray-600 rounded-full whitespace-nowrap">
            {study.approach}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-gray-800">Problem</h4>
            <p className="mt-2 text-gray-600">{study.problem}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Our Approach</h4>
            <p className="mt-2 text-gray-600">{study.outcomes}</p>
          </div>
        </div>

        <div className="mt-8">
          <h4 className="font-semibold text-gray-800 mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tech, index) => (
              <span key={index} className="px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h4 className="font-semibold text-gray-800 mb-4 text-center">Key Performance Indicators</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {study.performanceGains.map((kpi, index) => (
              <KpiHighlight key={index} metric={kpi.metric} value={kpi.value} />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h4 className="font-semibold text-gray-800 mb-4 text-center">Cost & Time Reduction</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {study.costTimeReduction.map((ctr, index) => (
              <div key={index} className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-xl font-bold text-green-700">{ctr.value}</p>
                <p className="text-sm text-gray-600">{ctr.metric}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;
