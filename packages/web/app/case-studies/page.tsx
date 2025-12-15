'use client';

import React, { useState } from 'react';
import { caseStudies as allCaseStudies, CaseStudy } from '@/src/lib/case-studies-data';
import CaseStudyCard from '@/src/components/features/case-studies/CaseStudyCard';
import FilterControls from '@/src/components/features/case-studies/FilterControls';
import TestimonialSlider from '@/src/components/features/case-studies/TestimonialSlider';

export default function CaseStudiesPage() {
  const [filteredStudies, setFilteredStudies] = useState<CaseStudy[]>(allCaseStudies);

  const testimonials = allCaseStudies.map(cs => cs.testimonial);

  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            Our Track Record
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We deliver results. Explore our case studies to see how we&apos;ve helped businesses like yours achieve their goals.
          </p>
        </div>

        <FilterControls 
          caseStudies={allCaseStudies} 
          onFilterChange={setFilteredStudies} 
        />

        <div className="mt-10">
          {filteredStudies.length > 0 ? (
            filteredStudies.map(study => (
              <CaseStudyCard key={study.id} study={study} />
            ))
          ) : (
            <div className="text-center py-16 px-4 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-700">No case studies match your criteria.</h3>
              <p className="mt-2 text-gray-500">Try adjusting your filters to see more of our work.</p>
            </div>
          )}
        </div>

        <TestimonialSlider testimonials={testimonials} />

      </main>
    </div>
  );
}