
'use client';

import React, { useState } from 'react';
import { Testimonial } from '@/src/lib/case-studies-data';
import VerifiedBadge from './VerifiedBadge';

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === testimonials.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  if (testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="w-full max-w-3xl mx-auto text-center p-8 my-12 bg-gray-100 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">What Our Clients Say</h2>
      <div className="relative">
        <blockquote className="text-lg italic text-gray-600 mb-4">
          &ldquo;{currentTestimonial.quote}&rdquo;
        </blockquote>
        <div className="flex items-center justify-center">
          <p className="font-semibold text-gray-900">{currentTestimonial.author}</p>
          <span className="mx-2 text-gray-400">|</span>
          <p className="text-gray-500">{currentTestimonial.role}, {currentTestimonial.company}</p>
          {currentTestimonial.verified && <div className="ml-3"><VerifiedBadge /></div>}
        </div>
        <button onClick={goToPrevious} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button onClick={goToNext} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="flex justify-center mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full mx-1.5 ${currentIndex === index ? 'bg-indigo-600' : 'bg-gray-300'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
