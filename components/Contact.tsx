import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-jp-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-jp-blue rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-white/10">
          
          {/* Contact Info (Left) */}
          <div className="lg:w-2/5 p-12 bg-jp-dark/50 text-white relative overflow-hidden backdrop-blur-md">
            {/* Abstract bg shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-jp-yellow opacity-5 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-jp-blue opacity-20 rounded-full -ml-10 -mb-10"></div>
            
            <h3 className="text-3xl font-bold mb-6">Let's Work Together</h3>
            <p className="text-gray-300 mb-10 leading-relaxed">
              Ready to start your next project? Fill out the form or contact me directly. I usually respond within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Phone className="text-jp-yellow" size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Call / WhatsApp</p>
                  <p className="text-lg font-bold">90233 26054</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Mail className="text-jp-yellow" size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Email</p>
                  <p className="text-lg font-bold">jpdesignstudio@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <MapPin className="text-jp-yellow" size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-lg font-bold">Available Worldwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Right) */}
          <div className="lg:w-3/5 p-12 bg-jp-blue">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-white mb-2">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-4 py-3 rounded-xl bg-jp-dark/30 border border-white/10 text-white placeholder-blue-200/50 focus:border-jp-yellow focus:ring-2 focus:ring-jp-yellow/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-white mb-2">Your Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-4 py-3 rounded-xl bg-jp-dark/30 border border-white/10 text-white placeholder-blue-200/50 focus:border-jp-yellow focus:ring-2 focus:ring-jp-yellow/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-white mb-2">Service Type</label>
                <select className="w-full px-4 py-3 rounded-xl bg-jp-dark/30 border border-white/10 text-white focus:border-jp-yellow focus:ring-2 focus:ring-jp-yellow/20 outline-none transition-all">
                  <option className="bg-jp-dark text-white">Select a service...</option>
                  <option className="bg-jp-dark text-white">Logo & Brand Identity</option>
                  <option className="bg-jp-dark text-white">Social Media Design</option>
                  <option className="bg-jp-dark text-white">Packaging</option>
                  <option className="bg-jp-dark text-white">Web Graphics / UI</option>
                  <option className="bg-jp-dark text-white">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-white mb-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell me about your project..." 
                  className="w-full px-4 py-3 rounded-xl bg-jp-dark/30 border border-white/10 text-white placeholder-blue-200/50 focus:border-jp-yellow focus:ring-2 focus:ring-jp-yellow/20 outline-none transition-all"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-jp-yellow text-jp-dark font-bold py-4 rounded-xl hover:bg-white hover:text-jp-blue transition-colors flex justify-center items-center gap-2 group"
              >
                Send Message 
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};