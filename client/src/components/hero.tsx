import { ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 cyber-gradient"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-cyber-cyan rounded-full animate-pulse-neon" data-testid="bg-dot-1"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-cyber-pink rounded-full animate-pulse-neon" style={{animationDelay: '0.5s'}} data-testid="bg-dot-2"></div>
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-cyber-green rounded-full animate-pulse-neon" style={{animationDelay: '1s'}} data-testid="bg-dot-3"></div>
        <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-cyber-purple rounded-full animate-pulse-neon" style={{animationDelay: '1.5s'}} data-testid="bg-dot-4"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-orbitron text-6xl md:text-8xl font-black mb-6" data-testid="hero-title">
          <span className="glitch-text text-cyber-cyan" data-text="CLOUDYHEAD">CLOUDYHEAD</span>
          <br />
          <span className="glitch-text text-cyber-cyan" data-text="CO">CO</span><span className="text-white">de</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="hero-description">
          Elite coding services for the digital frontier. We transform your vision into{" "}
          <span className="text-cyber-green font-semibold">cutting-edge reality</span> with{" "}
          <span className="text-cyber-purple font-semibold">cyberpunk precision</span>.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => scrollToSection('services')}
            className="bg-gradient-to-r from-cyber-cyan to-cyber-green px-8 py-4 rounded-lg neon-glow text-cyber-dark font-bold text-lg hover:scale-105 transform transition-all duration-300"
            data-testid="button-explore-services"
          >
            Explore Services
          </button>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="border-2 border-cyber-purple px-8 py-4 rounded-lg text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all duration-300 font-bold text-lg"
            data-testid="button-view-portfolio"
          >
            View Portfolio
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float" data-testid="scroll-indicator">
        <div className="w-6 h-10 border-2 border-cyber-cyan rounded-full flex justify-center">
          <ChevronDown className="w-4 h-4 text-cyber-cyan mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
