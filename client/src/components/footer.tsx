export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cyber-darker border-t border-cyber-cyan/30 py-12 px-6" data-testid="footer">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-orbitron text-2xl font-bold text-cyber-cyan mb-4" data-testid="footer-logo">
              &lt;CloudyheadCo/&gt;
            </div>
            <p className="text-gray-400 leading-relaxed" data-testid="footer-description">
              Elite coding services for the digital frontier. Transforming visions into cyberpunk reality.
            </p>
          </div>
          
          <div>
            <h4 className="font-orbitron text-lg font-bold text-white mb-4" data-testid="footer-links-title">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  data-testid="footer-link-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  data-testid="footer-link-portfolio"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-orbitron text-lg font-bold text-white mb-4" data-testid="footer-tech-title">Technologies</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">React & Next.js</span></li>
              <li><span className="text-gray-400">Python & AI/ML</span></li>
              <li><span className="text-gray-400">Blockchain & Web3</span></li>
              <li><span className="text-gray-400">Cloud & DevOps</span></li>
              <li><span className="text-gray-400">Swift & Xcode</span></li>
              <li><span className="text-gray-400">VS Code</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-cyber-cyan/30 mt-8 pt-8 text-center">
          <p className="text-gray-400" data-testid="footer-copyright">
            © 2025 CloudyheadCo Services. All rights reserved. | Engineered in the digital realm.
          </p>
        </div>
      </div>
    </footer>
  );
}
