import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    text: "Excellent work! Delivered high-quality designs with fast turnaround. JP really understood our brand's voice immediately.",
    author: "Sarah Jenkins",
    role: "Marketing Director, TechFlow"
  },
  {
    id: 2,
    text: "The new packaging design boosted our shelf presence significantly. Sales have increased by 20% since the rebrand.",
    author: "Michael Chen",
    role: "Founder, Organic Juice Co."
  },
  {
    id: 3,
    text: "Professional, creative, and easy to work with. The social media kit provided has made our daily posting so much easier.",
    author: "Elena Rodriguez",
    role: "CEO, Urban Coffee"
  }
];

export const Testimonials: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <section id="testimonials" className="py-24 bg-jp-dark text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">What Clients Say</h2>
          <div className="w-20 h-1.5 bg-jp-yellow mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <MotionDiv
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-jp-blue p-8 rounded-3xl relative border border-white/5 hover:border-jp-yellow/30 transition-colors"
            >
              <Quote className="text-jp-yellow mb-6 w-10 h-10 opacity-50" />
              <p className="text-lg leading-relaxed mb-6 font-light text-blue-100">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-jp-dark rounded-full overflow-hidden border-2 border-jp-yellow">
                    <img src={`https://picsum.photos/seed/user${item.id}/100`} alt={item.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">{item.author}</h4>
                  <p className="text-sm text-blue-200">{item.role}</p>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};