'use client';

import { useState, useEffect, useCallback } from 'react';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoPlayInterval = 3000; 
  const slides = [
    {
      id: 1,
      image: '/img/1.png'
    },
    {
      id: 2,
      image: '/img/2.png'
    },
    {
      id: 3,
      image: '/img/3.png'
    },
    {
      id: 4,
      image: '/img/4.png'
    },
    {
      id: 5,
      image: '/img/5.png'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-advance functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    
    <div className="relative w-full h-[400px] overflow-hidden">
      
      {/* Slides */}
      <div 
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full h-full flex-shrink-0 relative"
          >
            <img
              src={slide.image}
              alt={`Slide ${slide.id}`}
              className="absolute w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/80 p-2 rounded-full shadow-lg"
      >
        {'<'}
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/80 p-2 rounded-full shadow-lg"
      >
        {'>'}
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;