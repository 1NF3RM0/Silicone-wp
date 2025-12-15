
'use client';

import React, { useState, useMemo } from 'react';
import { CaseStudy } from '@/src/lib/case-studies-data';

interface FilterControlsProps {
  caseStudies: CaseStudy[];
  onFilterChange: (filteredStudies: CaseStudy[]) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ caseStudies, onFilterChange }) => {
  const [industry, setIndustry] = useState<string>('all');
  const [complexity, setComplexity] = useState<string>('all');

  const industries = useMemo(() => ['all', ...new Set(caseStudies.map(cs => cs.industry))], [caseStudies]);
  const complexities = useMemo(() => ['all', ...new Set(caseStudies.map(cs => cs.complexity))], [caseStudies]);

  React.useEffect(() => {
    const filtered = caseStudies.filter(cs => 
      (industry === 'all' || cs.industry === industry) &&
      (complexity === 'all' || cs.complexity === complexity)
    );
    onFilterChange(filtered);
  }, [industry, complexity, caseStudies, onFilterChange]);

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
      <div className="flex-1">
        <label htmlFor="industry-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Filter by Industry
        </label>
        <select
          id="industry-filter"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          {industries.map(ind => <option key={ind} value={ind}>{ind === 'all' ? 'All Industries' : ind}</option>)}
        </select>
      </div>
      <div className="flex-1">
        <label htmlFor="complexity-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Filter by Complexity
        </label>
        <select
          id="complexity-filter"
          value={complexity}
          onChange={(e) => setComplexity(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          {complexities.map(comp => <option key={comp} value={comp}>{comp === 'all' ? 'All Complexities' : comp}</option>)}
        </select>
      </div>
    </div>
  );
};

export default FilterControls;
