import React from 'react';
import { Instagram, Dribbble, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-jp-dark text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <a href="#home" className="text-3xl font-extrabold tracking-tight mb-6 block">
              JP <span className="text-jp-yellow">Design</span> Studio
            </a>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Crafting visual identities that leave a lasting impression. Let's create something amazing together.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-jp-yellow">Quick Links</h4>
            <ul className="space-y-4 text-gray-300">
              <li><a href="#about" className="hover:text-white transition-colors">About Me</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-jp-yellow">Follow Me</h4>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-jp-blue hover:scale-110 transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 hover:scale-110 transition-all">
                <Dribbble size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:scale-110 transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} JP Design Studio. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed & Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
};