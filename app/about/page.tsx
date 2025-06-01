'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { allProducts, Product } from '@/lib/products-data'; // Import allProducts

// Helper component for animated sections (optional, but good for reusability)
const AnimatedSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    // Remove the initial opacity-0 class after the animation finishes
    if (sectionRef.current) {
      sectionRef.current.classList.remove('opacity-0');
    }
  };

  return (
    <div ref={sectionRef} className="opacity-0" onAnimationEnd={handleAnimationEnd}>
      {children}
    </div>
  );
};

export default function AboutPage() {
  const sections = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Section ${i + 1} Title`,
    text: `This is placeholder text for section ${i + 1}. You can add your content here about your brand, mission, or specific aspects of kurtis and clothing.`,
    // Assign an image from allProducts to each section
    image: allProducts[i % allProducts.length]?.images[0] || '/placeholder.svg?height=400&width=300', // Use first image, cycle through products
  }));

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header Spacer - Adjust if needed based on fixed header height */}
      <div className="h-16"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-red-800">About Us</h1>
          <p className="mt-4 text-lg text-gray-600">Learn more about our story, values, and passion for traditional Indian wear.</p>
        </div>

        <div className="space-y-16">
          {sections.map((section, index) => (
            <AnimatedSection key={section.id}>
              <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2 lg:grid-cols-2-reverse'} gap-8 items-center`}>
                {/* Content Column */}
                <div className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} space-y-4`}>
                  <h2 className="text-3xl font-serif font-semibold text-gray-900">{section.title}</h2>
                  <p className="text-gray-700 leading-relaxed">{section.text}</p>
                  {/* Add more text paragraphs here if needed */}
                </div>

                {/* Images Column */}
                <div className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} grid grid-cols-1 gap-4`}>
                  {/* Display the assigned image */}
                  {section.image && (
                     <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-200">
                       <Image
                         src={section.image} // Use the image assigned to the section
                         alt={`About Section ${section.id} Image`}
                         fill
                         className="object-cover"
                         unoptimized
                       />
                     </div>
                  )}
                   {/* Add more images to this section as needed by accessing allProducts */}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
} 