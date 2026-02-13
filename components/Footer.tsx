
import React from 'react';
import { Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase">Detail<span className="text-red-600">Roadmap</span></span>
            </div>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              Accelerating the trajectory of detailing professionals worldwide through systematic growth, high-ticket systems, and elite conversion engines.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase text-sm tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#roadmap" className="hover:text-red-600 transition-colors">The Roadmap</a></li>
              <li><a href="#services" className="hover:text-red-600 transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Our Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase text-sm tracking-widest mb-6">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:row justify-between items-center gap-4 text-xs text-zinc-600 uppercase font-bold tracking-widest">
          <p>© 2024 DetailRoadmap. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
