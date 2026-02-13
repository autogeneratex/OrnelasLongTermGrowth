
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Trophy, 
  Rocket, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Maximize,
  Clock,
  LayoutGrid,
  Video,
  Star,
  Users,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      type: 'title',
      title: "Ornelas Auto Detailing",
      subtitle: "The Road to $20k+ Months",
      content: "A simple, no-fluff plan to dominate your local market and fill your shop with high-paying ceramic coating jobs.",
      accent: "Official Growth Plan"
    },
    {
      type: 'phase',
      number: "01",
      title: "Phase 1: Build Your Proof",
      length: "2-4 Weeks",
      goal: "Get People Talking",
      icon: <Trophy className="w-12 h-12" />,
      items: [
        "Post a video of EVERY car you finish (even basics)",
        "Film close-ups: wheel cleaning, foam baths, and shiny paint",
        "The Review Deal: Give a $10 discount ON THE SPOT for a Google Review"
      ]
    },
    {
      type: 'phase',
      number: "02",
      title: "Phase 2: Turn on the Lead Tap",
      length: "1 Month",
      goal: "Get Busy with Ads",
      icon: <Rocket className="w-12 h-12" />,
      items: [
        "Start Facebook Ads: 50% for standard details, 50% for Coatings",
        "Film EVERY Coating: Walkthroughs, before/afters, and expectation videos",
        "Ask every Coating client for a 30-second video testimonial"
      ]
    },
    {
      type: 'phase',
      number: "03",
      title: "Phase 3: Focus on the Big Money",
      length: "1 Month",
      goal: "Ceramic Coatings Only",
      icon: <Target className="w-12 h-12" />,
      items: [
        "Stop running ads for basic details—only advertise Coatings",
        "When people call for a wash, try to sell them a protection package",
        "Use your shiny Instagram page to prove you're the best in town"
      ]
    },
    {
      type: 'phase',
      number: "04",
      title: "Phase 4: Level Up",
      length: "Ongoing",
      goal: "Scale & Hire",
      icon: <TrendingUp className="w-12 h-12" />,
      items: [
        "Start Google Ads so you appear when people search 'Coatings near me'",
        "Hire your first helper to handle the basic prep work",
        "Keep the system running to stay booked 2-3 weeks out"
      ]
    },
    {
      type: 'partnership',
      title: "How We Help Ornelas",
      subtitle: "We handle the tech, you handle the cars",
      items: [
        { title: "Lead Tracker", desc: "A simple app to see all your new customers in one place", icon: <LayoutGrid className="w-6 h-6" /> },
        { title: "What To Film", desc: "We tell you exactly what to film so the videos go viral", icon: <Video className="w-6 h-6" /> },
        { title: "We Edit Everything", desc: "Send us the raw footage, we make it look professional", icon: <Star className="w-6 h-6" /> },
        { title: "Finding Real Buyers", desc: "We set up the ads to find people who actually have money", icon: <CheckCircle2 className="w-6 h-6" /> },
        { title: "Success Calls", desc: "Weekly 15-min calls to fix any problems and talk sales", icon: <Users className="w-6 h-6" /> }
      ]
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const renderSlide = (slide: any) => {
    switch (slide.type) {
      case 'title':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-12 relative overflow-hidden bg-black">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-red-600/20 rounded-full blur-[180px] -z-10"></div>
            <div className="mb-8 flex gap-3">
              <div className="p-4 bg-red-600 rounded-2xl shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                <Zap className="w-12 h-12 text-white fill-white" />
              </div>
            </div>
            <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter mb-4 leading-none">
              Ornelas <br /><span className="text-red-600">Auto Detailing</span>
            </h1>
            <h2 className="text-2xl font-bold text-zinc-400 mb-12 tracking-[0.2em] uppercase italic">
              {slide.subtitle}
            </h2>
            <p className="max-w-2xl text-xl text-zinc-500 font-medium mb-12">
              {slide.content}
            </p>
            <div className="inline-block px-8 py-3 bg-zinc-900 border border-zinc-800 rounded-full text-sm font-black tracking-widest text-red-600 uppercase">
              {slide.accent}
            </div>
          </div>
        );
      case 'phase':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
            <div className="lg:col-span-5 flex flex-col justify-center px-20 bg-zinc-950">
              <div className="text-red-600 font-black text-[12rem] mb-0 opacity-10 italic leading-none select-none">
                {slide.number}
              </div>
              <h2 className="text-6xl font-black uppercase italic mb-8 -mt-20 relative z-10 leading-[0.9]">
                {slide.title}
              </h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                  <Clock className="w-6 h-6 text-red-600" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-black uppercase">How Long</div>
                    <div className="text-lg font-bold text-zinc-200">{slide.length}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                  <Target className="w-6 h-6 text-red-600" />
                  <div>
                    <div className="text-[10px] text-zinc-500 font-black uppercase">The Big Goal</div>
                    <div className="text-lg font-bold text-zinc-200">{slide.goal}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center px-20 bg-zinc-900/20">
               <div className="space-y-12">
                 {slide.items.map((item: string, i: number) => (
                   <div key={i} className="flex gap-8 items-start group">
                     <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center flex-shrink-0 text-white font-black text-xl shadow-lg shadow-red-600/20">
                       {i + 1}
                     </div>
                     <p className="text-3xl font-bold text-zinc-100 leading-tight group-hover:text-red-500 transition-colors">
                       {item}
                     </p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        );
      case 'partnership':
        return (
          <div className="flex flex-col h-full px-20 py-16 bg-zinc-950">
            <div className="mb-12 flex justify-between items-end">
              <div>
                <h2 className="text-6xl font-black uppercase italic mb-2 tracking-tighter">
                  Our Job For <span className="text-red-600">You</span>
                </h2>
                <p className="text-xl text-zinc-500 font-bold uppercase tracking-widest italic">{slide.subtitle}</p>
              </div>
              <div className="mb-4">
                <ShieldCheck className="w-12 h-12 text-red-600" />
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 flex-grow">
              {slide.items.map((item: any, i: number) => (
                <div key={i} className="glass p-8 rounded-[2rem] group hover:bg-zinc-900/50 transition-all border border-zinc-800/50 hover:border-red-600/30">
                  <div className="text-red-600 mb-6 bg-red-600/10 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-3 uppercase italic tracking-tight">{item.title}</h3>
                  <p className="text-zinc-500 text-lg font-medium leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center relative bg-black selection:bg-red-600/50">
      <main className="presentation-container glass rounded-[3rem] overflow-hidden shadow-[0_0_150px_rgba(0,0,0,0.9)] relative group border-zinc-800/50">
        <div key={currentSlide} className="h-full slide-active">
          {renderSlide(slides[currentSlide])}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1.5 bg-zinc-900 w-full z-30">
          <div 
            className="h-full bg-red-600 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(220,38,38,0.8)]"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-2 transition-all duration-300 rounded-full ${
                i === currentSlide ? 'w-10 bg-red-600' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
              }`}
            />
          ))}
        </div>

        {/* Arrow Buttons */}
        <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <button 
            onClick={prevSlide}
            className="w-20 h-20 rounded-full glass border-zinc-800 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-600 transition-all pointer-events-auto"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-20 h-20 rounded-full glass border-zinc-800 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-600 transition-all pointer-events-auto"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>

        <div className="absolute top-10 left-12 font-black text-xs text-zinc-600 tracking-[0.5em] uppercase select-none">
          Ornelas Auto Detailing // Growth Deck
        </div>
      </main>

      {/* Footer Branding */}
      <div className="fixed bottom-6 left-12 right-12 flex justify-between items-center text-[10px] font-black tracking-[0.3em] text-zinc-700 uppercase">
        <div className="flex items-center gap-6">
          <span className="text-red-700 flex items-center gap-2"><Zap className="w-3 h-3 fill-red-700" /> High Performance Plan</span>
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-900"></span>
          <span>Slide {currentSlide + 1} of {slides.length}</span>
        </div>
        <div className="flex gap-10 items-center">
          <button onClick={() => document.documentElement.requestFullscreen()} className="hover:text-red-600 transition-colors flex items-center gap-2">
            <Maximize className="w-3 h-3" /> Presentation Mode
          </button>
          <span className="text-zinc-800">Private Strategy Document</span>
        </div>
      </div>
    </div>
  );
};

export default App;
