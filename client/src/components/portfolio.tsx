import { ExternalLink } from "lucide-react";

const portfolioItems = [
  {
    title: "NeoCommerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory, AI recommendations, and secure payment processing.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-cyan",
    technologies: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "CyberAnalytics AI",
    description: "Advanced analytics dashboard with machine learning insights and predictive modeling capabilities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-pink",
    technologies: ["Python", "TensorFlow", "D3.js"]
  },
  {
    title: "QuantumChat Mobile",
    description: "Secure messaging app with end-to-end encryption and real-time communication features.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-green",
    technologies: ["React Native", "Firebase", "WebRTC"]
  },
  {
    title: "DefiVault Protocol",
    description: "Decentralized finance platform with smart contracts for yield farming and liquidity mining.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-purple",
    technologies: ["Solidity", "Web3.js", "Ethereum"]
  },
  {
    title: "NexusCloud Architecture",
    description: "Scalable microservices architecture with auto-scaling, monitoring, and disaster recovery.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-cyan",
    technologies: ["AWS", "Kubernetes", "Docker"]
  },
  {
    title: "SmartGrid IoT System",
    description: "Internet of Things platform for smart home automation with AI-powered energy optimization.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-green",
    technologies: ["Arduino", "MQTT", "Node-RED"]
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-6 bg-cyber-gray" data-testid="portfolio-section">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6" data-testid="portfolio-title">
            <span className="text-cyber-green">PORTFOLIO</span>
            <span className="text-white">.LOG</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-testid="portfolio-description">
            Digital masterpieces crafted in the cyber realm
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div 
              key={item.title}
              className="neon-border rounded-lg overflow-hidden group hover:scale-105 transform transition-all duration-300"
              data-testid={`portfolio-item-${index}`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-48 object-cover"
                data-testid={`portfolio-image-${index}`}
              />
              <div className="p-6 cyber-gradient">
                <h3 className={`font-orbitron text-xl font-bold text-${item.color} mb-2`} data-testid={`portfolio-title-${index}`}>
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4" data-testid={`portfolio-description-${index}`}>
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.map((tech, techIndex) => (
                    <span 
                      key={tech}
                      className={`bg-${item.color}/20 text-${item.color} px-2 py-1 text-xs rounded`}
                      data-testid={`portfolio-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button 
                  className="text-cyber-cyan hover:text-cyber-green transition-colors text-sm font-semibold flex items-center gap-1"
                  data-testid={`portfolio-link-${index}`}
                >
                  View Project <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
