import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioItem } from '../types';

const portfolioItems: PortfolioItem[] = [
  { id: 1, title: 'Lumina Tech', category: 'Logos', image: 'https://picsum.photos/seed/p1/600/400' },
  { id: 2, title: 'Organic Juice', category: 'Packaging', image: 'https://picsum.photos/seed/p2/600/800' },
  { id: 3, title: 'Fitness App', category: 'UI Design', image: 'https://picsum.photos/seed/p3/600/500' },
  { id: 4, title: 'Summer Festival', category: 'Posters', image: 'https://picsum.photos/seed/p4/600/700' },
  { id: 5, title: 'Urban Coffee', category: 'Social Media', image: 'https://picsum.photos/seed/p5/600/600' },
  { id: 6, title: 'Neon Brand', category: 'Logos', image: 'https://picsum.photos/seed/p6/600/450' },
  { id: 7, title: 'Eco Skincare', category: 'Packaging', image: 'https://picsum.photos/seed/p7/600/550' },
  { id: 8, title: 'Dashboard Pro', category: 'UI Design', image: 'https://picsum.photos/seed/p8/600/400' },
];

const categories = ['All', 'Logos', 'Social Media', 'Posters', 'Packaging', 'UI Design'];

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const MotionDiv = motion.div as any;

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-jp-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">My Work</h2>
            <p className="text-gray-400 text-lg">A selection of my best creative projects.</p>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-jp-yellow text-jp-dark shadow-lg shadow-jp-yellow/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <MotionDiv 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <MotionDiv
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-gray-800"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover aspect-[4/5] lg:aspect-auto group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-jp-blue/90 via-jp-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-jp-yellow text-sm font-bold uppercase tracking-wider mb-1">{item.category}</span>
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </MotionDiv>
            ))}
          </AnimatePresence>
        </MotionDiv>
        
        <div className="mt-16 text-center">
            <a href="#contact" className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-jp-yellow pb-1 hover:text-jp-yellow transition-colors