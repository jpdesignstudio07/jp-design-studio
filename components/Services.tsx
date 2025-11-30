import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Instagram, FileText, Image, Package, Monitor } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: 'Logo & Brand Identity',
    description: 'Crafting unique and memorable logos that define your brand personality.',
    icon: <PenTool size={32} />
  },
  {
    title: 'Social Media Design',
    description: 'Engaging graphics for Instagram, Facebook, and LinkedIn to boost presence.',
    icon: <Instagram size={32} />
  },
  {
    title: 'Print Media',
    description: 'High-quality flyers, brochures, and catalogues for your marketing needs.',
    icon: <FileText size={32} />
  },
  {
    title: 'Ad Creatives',
    description: 'Eye-catching banners, posters, and digital ads that drive conversions.',
    icon: <Image size={32} />
  },
  {
    title: 'Packaging Design',
    description: 'Standout packaging solutions that pop off the shelf and delight customers.',
    icon: <Package size={32} />
  },
  {
    title: 'UI/UX Graphics',
    description: 'Modern and clean web assets to enhance user experience on your site.',
    icon: <Monitor size={32} />
  },
];

export const Services: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <section id="services" className="py-24 bg-jp-blue text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-jp-dark rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-jp-yellow rounded-full blur-[120px] opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">What I Do</h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            Comprehensive design services tailored to meet your business objectives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-jp-dark/20 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-jp-yellow/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-jp-yellow mb-6 group-hover:scale-110 group-hover:bg-jp-yellow group-hover:text-jp-dark transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-blue-100/70 leading-relaxed group-hover:text-white transition-colors">
                {service.description}
              </p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};