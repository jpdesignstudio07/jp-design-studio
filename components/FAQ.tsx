import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

const faqs: FaqItem[] = [
  {
    question: "How long does a project take?",
    answer: "Timelines depend on the scope. A logo usually takes 3-5 days, while a full branding package might take 2-3 weeks. Simple tasks can be done in 24-48 hours."
  },
  {
    question: "Do you provide revisions?",
    answer: "Yes, I believe in collaboration. I offer unlimited revisions within reason until you are completely satisfied with the final design."
  },
  {
    question: "Do you give source files?",
    answer: "Absolutely. Once the project is finalized and paid for, you will receive all source files (AI, PSD, PDF) alongside high-resolution web formats (PNG, JPEG, SVG)."
  },
  {
    question: "What do you need to get started?",
    answer: "I usually need a brief describing your business, your target audience, preferred style examples, and any specific content (text/images) needed for the design."
  }
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const MotionDiv = motion.div as any;

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-jp-dark">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400">Got questions? I've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <MotionDiv 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 hover:bg-white/10 transition-colors"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className={`font-bold text-lg ${activeIndex === index ? 'text-jp-yellow' : 'text-white'}`}>
                  {faq.question}
                </span>
                <span className={`p-2 rounded-full ${activeIndex === index ? 'bg-jp-yellow text-jp-dark' : 'bg-white/10 text-white'}`}>
                  {activeIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <MotionDiv
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-gray-300 leading-relaxed border-t border-white/10 mt-2">
                      {faq.answer}
                    </div>
                  </MotionDiv>
                )}
              </AnimatePresence>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};