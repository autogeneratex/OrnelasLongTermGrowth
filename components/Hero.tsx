
import React from 'react';
import { ChevronRight, ShieldCheck, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-20 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 -right-24 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-8 animate-pulse">
            <ShieldCheck className="w-4 h-4" /> Now Accepting Partners for Q3
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 uppercase italic">
            Dominate the <span className="text-red-600">High-Ticket</span> Detailing Market
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
            We don't just run ads. We build a high-conversion sales pipeline and content engine designed specifically for ceramic coating professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2 red-glow-hover">
              Get Your Roadmap <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 text-zinc-100 px-8 py-4 rounded-xl text-lg font-bold hover:bg-zinc-800 transition-all">
              <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
                <Play className="w-3 h-3 text-white fill-white" />
              </div>
              Watch Strategy
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative hidden lg:block">
          <div className="relative z-10 p-4 bg-zinc-900 rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden">
             <div className="aspect-[4/5] rounded-2xl bg-zinc-800 relative overflow-hidden">
               <img 
                 src="https://picsum.photos/seed/detailing1/800/1000" 
                 alt="Professional Detailing" 
                 className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6">
                 <div className="bg-red-600/90 backdrop-blur-md p-4 rounded-xl border border-red-500/50">
                    <div className="text-xs text-white/70 uppercase font-bold mb-1">Current Campaign Result</div>
                    <div className="flex items-end justify-between">
                      <div className="text-2xl font-black text-white">$14,200</div>
                      <div className="text-xs text-green-300 font-bold">+142% MoM</div>
                    </div>
                 </div>
               </div>
             </div>
          </div>
          {/* Decorative bars */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-600 -z-10 rounded-2xl opacity-50 blur-sm"></div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-zinc-800 -z-10 rounded-2xl"></div>
        </div>
      </div>
    </section>
  );
};
