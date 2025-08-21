import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-dark/90 backdrop-blur-md border-b border-cyber-cyan/30" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="font-orbitron text-2xl font-bold text-cyber-cyan glitch-text cursor-pointer" 
            data-text="<CloudyheadCo/>"
            onClick={() => scrollToSection('home')}
            data-testid="logo"
          >
            &lt;CloudyheadCo/&gt;
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-white hover:text-cyber-cyan transition-colors duration-300 font-medium"
              data-testid="link-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-white hover:text-cyber-cyan transition-colors duration-300 font-medium"
              data-testid="link-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-white hover:text-cyber-cyan transition-colors duration-300 font-medium"
              data-testid="link-portfolio"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-white hover:text-cyber-cyan transition-colors duration-300 font-medium"
              data-testid="link-contact"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('booking')} 
              className="bg-gradient-to-r from-cyber-purple to-cyber-pink px-4 py-2 rounded neon-glow text-white font-semibold"
              data-testid="button-book-now"
            >
              Book Now
            </button>
          </div>
          
          <button 
            className="md:hidden text-cyber-cyan"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4" data-testid="mobile-menu">
            <button 
              onClick={() => scrollToSection('home')} 
              className="block w-full text-left text-white hover:text-cyber-cyan transition-colors duration-300 font-medium py-2"
              data-testid="mobile-link-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left text-white hover:text-cyber-cyan transition-colors duration-300 font-medium py-2"
              data-testid="mobile-link-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="block w-full text-left text-white hover:text-cyber-cyan transition-colors duration-300 font-medium py-2"
              data-testid="mobile-link-portfolio"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left text-white hover:text-cyber-cyan transition-colors duration-300 font-medium py-2"
              data-testid="mobile-link-contact"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('booking')} 
              className="bg-gradient-to-r from-cyber-purple to-cyber-pink px-4 py-2 rounded neon-glow text-white font-semibold w-full mt-4"
              data-testid="mobile-button-book-now"
            >
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
