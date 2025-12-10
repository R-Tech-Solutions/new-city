import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Discover Paradise',
    subtitle: 'Explore the Pearl of the Indian Ocean'
  },
  {
    image: 'https://images.pexels.com/photos/127160/pexels-photo-127160.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Ancient Wonders',
    subtitle: 'Experience 2,500 Years of Rich Heritage'
  },
  {
    image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Tea Country',
    subtitle: 'Journey Through Misty Mountains'
  },
  {
    image: 'https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=1920',
    title: 'Tropical Beaches',
    subtitle: 'Relax on Golden Sands & Crystal Waters'
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-primary">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-primary z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${index === current ? 'scale-110' : 'scale-100'
              }`}
          />
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-5xl mx-auto">
          <span className="inline-block py-2 px-6 rounded-full glass-dark text-accent text-sm font-bold tracking-[0.2em] uppercase mb-6 animate-slide-up backdrop-blur-md border border-accent/20">
            Welcome to Sri Lanka
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {slides[current].title}
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 font-light mb-10 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {slides[current].subtitle}
          </p>
          <button className="group bg-accent hover:bg-accent-dark text-primary px-10 py-5 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_rgba(251,191,36,0.3)] flex items-center gap-3 mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Start Your Adventure
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 right-0 z-20 flex justify-between items-end px-8 md:px-16 pointer-events-none">
        <div className="flex gap-4 pointer-events-auto">
          <button
            onClick={goToPrevious}
            className="p-4 rounded-full glass-dark text-white hover:bg-accent hover:text-primary transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={goToNext}
            className="p-4 rounded-full glass-dark text-white hover:bg-accent hover:text-primary transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex gap-3 pointer-events-auto">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${index === current ? 'bg-accent w-12' : 'bg-white/30 w-6 hover:bg-white/50'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}