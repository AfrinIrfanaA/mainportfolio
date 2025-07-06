import { ChevronDown, User } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section id="home" className="gradient-bg min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full floating"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-full floating" style={{animationDelay: '-2s'}}></div>
      <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-white/10 rounded-full floating" style={{animationDelay: '-4s'}}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-12">
          <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/40 flex items-center justify-center floating glow-effect">
            <User className="w-20 h-20 text-white" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 typewriter">
            Afrin Irfana A
          </h1>
          <h2 className="text-xl md:text-3xl text-white/95 mb-8 font-medium">
            <span className="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-purple-200">
              AI & Data Science Engineer | MERN Stack Developer | React Enthusiast
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed">
            Building intelligent, real-time web applications using AI and modern web tech.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="#contact" 
            className="btn-primary text-white px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </a>
          <a 
            href="#projects" 
            className="interactive-card border-2 border-white/50 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          >
            View My Work
          </a>
        </div>
        
        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/70" />
        </div>
      </div>
    </section>
  );
};
