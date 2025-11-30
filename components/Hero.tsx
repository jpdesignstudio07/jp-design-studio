import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Palette, Layout } from 'lucide-react';

export const Hero: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-jp-dark">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-jp-blue/10 -z-10 rounded-l-[100px] hidden lg:block" />
      <div className="absolute top-20 right-[-100px] w-96 h-96 bg-jp-blue/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-[-100px] w-80 h-80 bg-jp-yellow/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <MotionDiv 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 text-jp-yellow rounded-full text-sm font-semibold mb-6">
            👋 Welcome to JP Design Studio
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Creative Graphic Design That <span className="text-jp-yellow">Elevates</span> Your Brand
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
            I craft modern, strategic, and visually powerful designs for businesses worldwide. Let's turn your vision into a visual masterpiece.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-jp-yellow text-jp-dark font-bold rounded-2xl hover:shadow-[0_0_20px_rgba(255,216,14,0.3)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Start Your Project <ArrowRight size={20} />
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-4 border-2 border-white/20 text-white font-bold rounded-2xl hover:bg-white hover:text-jp-dark transition-all flex items-center justify-center"
            >
              View Portfolio
            </a>
          </div>
        </MotionDiv>

        {/* Right Image/Graphic */}
        <MotionDiv 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-jp-dark/50 backdrop-blur-sm rounded-3xl p-2 border border-white/10 rotate-2 hover:rotate-0 transition-transform duration-500">
             <img 
               src="https://picsum.photos/seed/designhero/600/500" 
               alt="Design Work" 
               className="rounded-2xl w-full object-cover h-[400px] lg:h-[500px]"
             />
             
             {/* Floating Cards */}
             <MotionDiv 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4 }}
               className="absolute -left-8 top-12 bg-jp-blue border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3"
             >
                <div className="bg-white/10 p-2 rounded-lg text-jp-yellow">
                  <Palette size={24} />
                </div>
                <div>
                  <p className="text-xs text-blue-200 font-medium">Project</p>
                  <p className="font-bold text-white">Brand Identity</p>
                </div>
             </MotionDiv>

             <MotionDiv 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 5, delay: 1 }}
               className="absolute -right-8 bottom-20 bg-[#2f2e4a] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3"
             >
                <div className="bg-jp-yellow/20 p-2 rounded-lg text-jp-yellow">
                  <Layout size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Status</p>
                  <p className="font-bold text-white">Pixel Perfect</p>
                </div>
             </MotionDiv>
          </div>
          
          {/* Decorative Wave behind image */}
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-jp-blue rounded-3xl -z-10 opacity-30"></div>
        </MotionDiv>

      </div>
    </section>
  );
};