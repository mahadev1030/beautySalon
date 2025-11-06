'use client';

import { useState } from 'react';

interface GalleryImage {
  id: number;
  src: string;
  category: string;
  alt: string;
}

export default function GalleryPage() {
  const categories = ['All', 'Hair', 'Makeup', 'Nails', 'Facial'];
  const [activeCategory, setActiveCategory] = useState('All');

  // This would typically come from your backend or CMS
  const images: GalleryImage[] = [
    {
      id: 1,
      src: '/gallery/hair-1.jpg',
      category: 'Hair',
      alt: 'Hair styling example 1',
    },
    {
      id: 2,
      src: '/gallery/makeup-1.jpg',
      category: 'Makeup',
      alt: 'Makeup example 1',
    },
    // Add more images here
  ];

  const filteredImages = images.filter(
    (image) => activeCategory === 'All' || image.category === activeCategory
  );

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-8">Our Gallery</h1>
        <p className="text-gray-600 text-center mb-12">
          Browse through our collection of beautiful transformations and styling work
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full ${
                activeCategory === category
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              } transition-colors`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
              {/* Replace with actual images once you have them */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                {image.category} Image Placeholder
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Love What You See?</h2>
          <p className="text-gray-600 mb-8">Book an appointment and let us transform your look</p>
          <a
            href="/booking"
            className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition-colors inline-block"
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
}