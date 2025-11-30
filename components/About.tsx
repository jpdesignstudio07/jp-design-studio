import React from 'react';
import { motion } from 'framer-motion';
import { StatItem } from '../types';

const stats: StatItem[] = [
  { value: '4+', label: 'Years Experience' },
  { value: '200+', label: 'Projects Completed' },
  { value: '150+', label: 'Clients Served' },
  { value: '10+', label: 'Industries' },
];

export const About: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <section id="about" className="py-24 bg-jp-dark relative overflow-hidden">
       {/* Subtle background element */}
       <div className="absolute top-1/2 left-0 w-64 h-64 bg-jp-blue/20 blur-[120px] rounded-full -translate-y-1/2 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <MotionDiv
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
          >
            <h4 className="text-jp-yellow font-bold uppercase tracking-wider mb-2">About Me</h4>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              I’m JP, a designer driven by <span className="relative z-10 inline-block px-2">passion <span className="absolute bottom-1 left-0 w-full h-3 bg-jp-blue -z-10"></span></span> & strategy.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              I’m a professional graphic designer with 4+ years of experience creating clean and impactful designs for brands across multiple industries. My approach blends artistic vision with market strategy to ensure every pixel serves a purpose.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 p-6 rounded-2xl border-l-4 border-jp-blue backdrop-blur-sm">
                <h3 className="font-bold text-xl text-white mb-2">Mission</h3>
                <p className="text-sm text-gray-400">To create meaningful, strategic design solutions that solve real business problems.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border-l-4 border-jp-yellow backdrop-blur-sm">
                <h3 className="font-bold text-xl text-white mb-2">Vision</h3>
                <p className="text-sm text-gray-400">To build brands that connect, inspire, and stand the test of time.</p>
              </div>
            </div>
          </MotionDiv>

          {/* Stats Grid */}
          <MotionDiv
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-3xl text-center transition-all hover:scale-105 ${
                  index % 2 === 0 
                  ? 'bg-jp-blue text-white shadow-lg shadow-jp-blue/20' 
                  : 'bg-white/5 border border-white/10 text-white'
                }`}
              >
                <h3 className={`text-4xl lg:text-5xl font-bold mb-2 ${index % 2 === 0 ? 'text-jp-yellow' : 'text-white'}`}>
                  {stat.value}
                </h3>
                <p className={`font-medium ${index % 2 === 0 ? 'text-blue-100' : 'text-gray-400'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </MotionDiv>

        </div>
      </div>
    </section>
  );
};