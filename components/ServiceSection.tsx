
import React from 'react';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ServiceSectionProps {
  services: Service[];
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({ services }) => {
  return (
    <section id="services" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 uppercase italic leading-tight">
              We Don't Just Guide. <br />
              <span className="text-red-600">We Build.</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Think of us as your external operations team. From technical integration to creative direction, we handle the heavy lifting so you can focus on the craft.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-600 font-bold">01</div>
                <div>
                  <h4 className="font-bold text-white uppercase text-sm mb-1">Weekly Syncs</h4>
                  <p className="text-zinc-500 text-sm">Strategic alignment to ensure KPI targets are hit every single month.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-600 font-bold">02</div>
                <div>
                  <h4 className="font-bold text-white uppercase text-sm mb-1">Algorithm Mastery</h4>
                  <p className="text-zinc-500 text-sm">Content engineered specifically to trigger viral potential in your local market.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className={`p-8 rounded-3xl border transition-all duration-300 group ${
                  idx === 0 
                    ? 'sm:col-span-2 bg-red-600 border-red-500' 
                    : 'bg-zinc-900 border-zinc-800 hover:border-red-600/30'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  idx === 0 ? 'bg-white text-red-600' : 'bg-zinc-800 text-red-600 group-hover:bg-red-600 group-hover:text-white'
                }`}>
                  {service.icon}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${idx === 0 ? 'text-white' : 'text-zinc-100'}`}>
                  {service.title}
                </h3>
                <p className={`text-sm leading-relaxed ${idx === 0 ? 'text-red-50' : 'text-zinc-400'}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
