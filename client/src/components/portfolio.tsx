import { ExternalLink } from "lucide-react";
import { Link } from "wouter";
import trippitScreenshot from "@assets/Screenshot (3)_1755805190185.png";
import astaraScreenshot from "@assets/astara-screenshot.jpeg";

const portfolioItems = [
  {
    title: "Trippit",
    description: "Hazard tracking application for locating and pinning potholes and road hazards with community reporting features.",
    image: trippitScreenshot,
    color: "cyber-cyan",
    technologies: ["React Native", "Geolocation", "Firebase"]
  },
  {
    title: "Astara Natal Chart App",
    description: "Professional natal chart generator powered by Swiss Ephemeris for precise astrological calculations with asteroid tracking and interactive wheel visualization.",
    image: astaraScreenshot,
    color: "cyber-purple",
    technologies: ["React Native", "Swiss Ephemeris", "Python Backend"]
  },
  {
    title: "TerraPulse",
    description: "Schumann resonance monitoring app that records current and previous frequency spikes with mobile-friendly tracking for on-the-go monitoring.",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-green",
    technologies: ["React Native", "Real-time APIs", "Push Notifications"]
  },
  {
    title: "Void",
    description: "Psychological horror game set in an old terminal chatroom where paranoia builds through uncomfortable noises and disturbing chat responses.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-pink",
    technologies: ["Unity", "C#", "FMOD Audio"]
  },
  {
    title: "Lost Paws",
    description: "Pet recovery platform connecting lost pet owners with local community members and shelters.",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    color: "cyber-cyan",
    technologies: ["React Native", "Firebase", "Geolocation"]
  }
];

// Helper function to convert title to URL slug
const getProjectSlug = (title: string): string => {
  return title.toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/--+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
};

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
                className={`w-full h-48 ${item.title === 'Astara Natal Chart App' ? 'object-contain bg-black' : 'object-cover'}`}
                style={item.title === 'Astara Natal Chart App' ? { objectPosition: 'center top' } : {}}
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
                <Link 
                  href={`/project/${getProjectSlug(item.title)}`}
                  className="text-cyber-cyan hover:text-cyber-green transition-colors text-sm font-semibold flex items-center gap-1"
                  data-testid={`portfolio-link-${index}`}
                >
                  View Project <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
