import { useRoute } from "wouter";
import { ArrowLeft, ExternalLink, Calendar, Users, Code } from "lucide-react";
import { Link } from "wouter";
import trippitScreenshot from "@assets/Screenshot (3)_1755805190185.png";
import astaraScreenshot from "@assets/astara-screenshot.jpeg";

interface ProjectData {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  images: string[];
  color: string;
  technologies: string[];
  category: string;
  duration: string;
  team: string;
  features: string[];
  challenges: string[];
  outcomes: string[];
}

const projectsData: Record<string, ProjectData> = {
  trippit: {
    id: "trippit",
    title: "Trippit",
    description: "Hazard tracking application for locating and pinning potholes and road hazards with community reporting features.",
    fullDescription: "Trippit is a comprehensive hazard tracking application designed to improve road safety through community collaboration. Users can report and pin dangerous road conditions like potholes, debris, construction zones, and other hazards in real-time. The app features an interactive map interface, severity rating system, and community verification to ensure accuracy of reported hazards.",
    images: [trippitScreenshot],
    color: "cyber-cyan",
    technologies: ["React Native", "Geolocation", "Firebase", "Google Maps API", "Push Notifications"],
    category: "Mobile App",
    duration: "4 months",
    team: "Solo Developer",
    features: [
      "Real-time hazard reporting and mapping",
      "GPS-based location tracking",
      "Community verification system",
      "Photo upload for hazard documentation",
      "Push notifications for nearby hazards",
      "Severity rating and categorization"
    ],
    challenges: [
      "Implementing accurate GPS tracking",
      "Managing real-time data synchronization",
      "Optimizing map performance with multiple markers",
      "Creating intuitive user interface for quick reporting"
    ],
    outcomes: [
      "Successfully deployed to app stores",
      "Active community of road safety advocates",
      "Improved local road maintenance awareness",
      "Positive user feedback on interface design"
    ]
  },
  "astara-natal-chart-app": {
    id: "astara-natal-chart-app",
    title: "Astara Natal Chart App",
    description: "Professional natal chart generator powered by Swiss Ephemeris for precise astrological calculations with asteroid tracking and interactive wheel visualization.",
    fullDescription: "Astara is a comprehensive astrological application that leverages the renowned Swiss Ephemeris database to generate highly accurate natal charts with precise planetary positions, house placements, and degree measurements. The app features extensive asteroid tracking capabilities, covering major asteroids like Chiron, Ceres, Pallas, Juno, and Vesta, alongside traditional planets. Users can explore their birth charts through an intuitive interactive wheel interface that displays all celestial bodies, aspects, and house cusps with professional-grade accuracy. The application calculates complex astrological elements including planetary aspects, house overlays, midpoints, and provides detailed interpretations for both traditional and modern astrological practices.",
    images: [astaraScreenshot],
    color: "cyber-purple",
    technologies: ["React Native", "Swiss Ephemeris", "Python Backend", "Astronomical Algorithms", "Canvas API", "SQLite"],
    category: "Mobile App",
    duration: "8 months",
    team: "Solo Developer",
    features: [
      "Swiss Ephemeris integration for astronomical accuracy",
      "Interactive natal chart wheel with 360° visualization",
      "Comprehensive asteroid tracking (Chiron, Ceres, Pallas, Juno, Vesta)",
      "Precise degree calculations for all planetary positions",
      "Multiple house systems (Placidus, Koch, Whole Sign, Equal)",
      "Advanced aspect patterns and orb calculations",
      "Detailed planetary interpretations and meanings",
      "Birth time rectification tools",
      "Progressed and transit chart overlays",
      "Custom chart themes and color schemes"
    ],
    challenges: [
      "Integrating Swiss Ephemeris C library with mobile framework",
      "Optimizing astronomical calculations for mobile performance",
      "Creating smooth interactive wheel navigation",
      "Managing large ephemeris data files efficiently",
      "Implementing accurate house cusp calculations",
      "Designing intuitive touch interactions for chart exploration"
    ],
    outcomes: [
      "Achieved sub-arcsecond accuracy in planetary positions",
      "Successfully integrated 50+ asteroids with real-time tracking",
      "Smooth 60fps wheel interactions on mobile devices",
      "Professional astrologers endorsement for calculation accuracy",
      "Featured in major astrology publications and forums",
      "Growing user base of serious astrology practitioners"
    ]
  },
  terrapulse: {
    id: "terrapulse",
    title: "TerraPulse: Schumann Resonance",
    description: "Earth frequency monitoring application tracking Schumann resonance patterns and environmental data.",
    fullDescription: "TerraPulse monitors and visualizes the Earth's Schumann resonance frequencies in real-time. This scientific application tracks the natural electromagnetic frequencies of our planet, providing insights into global atmospheric conditions and their potential effects on human consciousness and well-being.",
    images: ["https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"],
    color: "cyber-green",
    technologies: ["React", "D3.js", "Real-time Data", "Scientific APIs", "WebSocket"],
    category: "Web Application",
    duration: "3 months",
    team: "Solo Developer",
    features: [
      "Real-time frequency monitoring",
      "Historical data visualization",
      "Interactive frequency charts",
      "Global monitoring stations data",
      "Frequency analysis tools",
      "Educational content about Schumann resonance"
    ],
    challenges: [
      "Processing complex scientific data",
      "Creating real-time visualizations",
      "Ensuring data accuracy and reliability",
      "Making scientific content accessible"
    ],
    outcomes: [
      "Valuable tool for researchers",
      "Educational resource for students",
      "Recognition in scientific communities",
      "Consistent real-time data delivery"
    ]
  },
  void: {
    id: "void",
    title: "Void",
    description: "Minimalist digital workspace and productivity app focused on distraction-free content creation.",
    fullDescription: "Void is a minimalist productivity application designed to eliminate distractions and enhance focus during creative work. The app provides a clean, distraction-free environment for writing, coding, and other creative tasks, with features that promote deep work and sustained concentration.",
    images: ["https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"],
    color: "cyber-pink",
    technologies: ["React", "Electron", "Local Storage", "Markdown", "Typography.js"],
    category: "Desktop Application",
    duration: "2 months",
    team: "Solo Developer",
    features: [
      "Distraction-free writing environment",
      "Markdown support with live preview",
      "Focus mode with timer",
      "Document organization system",
      "Customizable themes and typography",
      "Offline functionality"
    ],
    challenges: [
      "Creating truly minimalist interface",
      "Balancing functionality with simplicity",
      "Optimizing performance for large documents",
      "Cross-platform compatibility"
    ],
    outcomes: [
      "Improved productivity for users",
      "Positive feedback on minimalist design",
      "Growing community of writers and creators",
      "Featured in productivity tool lists"
    ]
  },
  "lost-paws": {
    id: "lost-paws",
    title: "Lost Paws",
    description: "Pet recovery platform connecting lost pet owners with local community members and shelters.",
    fullDescription: "Lost Paws is a comprehensive pet recovery platform that harnesses the power of community to help reunite lost pets with their families. The app provides tools for posting missing pet alerts, organizing search efforts, and connecting with local shelters and rescue organizations.",
    images: ["https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"],
    color: "cyber-cyan",
    technologies: ["React Native", "Firebase", "Geolocation", "Image Recognition", "Push Notifications"],
    category: "Mobile App",
    duration: "5 months",
    team: "Solo Developer",
    features: [
      "Lost pet reporting system",
      "Community alert network",
      "Photo-based pet identification",
      "Geolocation-based search",
      "Shelter and rescue integration",
      "Success story tracking"
    ],
    challenges: [
      "Building community engagement features",
      "Implementing effective search algorithms",
      "Managing sensitive pet owner data",
      "Creating intuitive emergency reporting"
    ],
    outcomes: [
      "Successful pet reunifications",
      "Strong community adoption",
      "Partnership with local shelters",
      "Recognition from animal welfare organizations"
    ]
  }
};

export default function Project() {
  const [, params] = useRoute("/project/:id");
  const projectId = params?.id;
  
  if (!projectId || !projectsData[projectId]) {
    return (
      <div className="min-h-screen bg-cyber-dark text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-orbitron text-cyber-cyan mb-4">Project Not Found</h1>
          <Link href="/" className="text-cyber-purple hover:text-cyber-pink transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const project = projectsData[projectId];

  return (
    <div className="min-h-screen bg-cyber-dark text-white">
      {/* Header */}
      <header className="bg-cyber-darker border-b border-cyber-cyan/30 py-6 px-6">
        <div className="container mx-auto max-w-6xl">
          <Link href="/" className="inline-flex items-center text-cyber-cyan hover:text-cyber-green transition-colors mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Portfolio
          </Link>
          <h1 className={`font-orbitron text-4xl md:text-5xl font-bold text-${project.color} mb-2`}>
            {project.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {project.description}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Project Images */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-orbitron text-2xl font-bold text-white mb-6">Project Gallery</h2>
                  <div className="grid gap-6">
                    {project.images.map((image, index) => (
                      <div key={index} className="neon-border rounded-lg overflow-hidden">
                        <img 
                          src={image} 
                          alt={`${project.title} screenshot ${index + 1}`}
                          className={`w-full h-auto ${projectId === 'astara-natal-chart-app' ? 'object-contain' : 'object-cover'}`}
                          style={projectId === 'astara-natal-chart-app' ? { objectPosition: 'center top' } : {}}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Full Description */}
                <div>
                  <h2 className="font-orbitron text-2xl font-bold text-white mb-6">About This Project</h2>
                  <div className="neon-border rounded-lg p-6 cyber-gradient">
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {project.fullDescription}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h2 className="font-orbitron text-2xl font-bold text-white mb-6">Key Features</h2>
                  <div className="neon-border rounded-lg p-6 cyber-gradient">
                    <ul className="space-y-3">
                      {project.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-gray-300">
                          <div className={`w-2 h-2 bg-${project.color} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Challenges & Outcomes */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h2 className="font-orbitron text-xl font-bold text-white mb-4">Technical Challenges</h2>
                    <div className="neon-border rounded-lg p-4 cyber-gradient">
                      <ul className="space-y-2 text-sm">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="text-gray-400">• {challenge}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h2 className="font-orbitron text-xl font-bold text-white mb-4">Project Outcomes</h2>
                    <div className="neon-border rounded-lg p-4 cyber-gradient">
                      <ul className="space-y-2 text-sm">
                        {project.outcomes.map((outcome, index) => (
                          <li key={index} className="text-gray-400">• {outcome}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">
                {/* Project Details */}
                <div className="neon-border rounded-lg p-6 cyber-gradient">
                  <h3 className="font-orbitron text-xl font-bold text-white mb-4">Project Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center text-gray-300">
                      <Code className="w-5 h-5 mr-3 text-cyber-cyan" />
                      <div>
                        <p className="text-sm text-gray-400">Category</p>
                        <p className="font-semibold">{project.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Calendar className="w-5 h-5 mr-3 text-cyber-green" />
                      <div>
                        <p className="text-sm text-gray-400">Duration</p>
                        <p className="font-semibold">{project.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Users className="w-5 h-5 mr-3 text-cyber-purple" />
                      <div>
                        <p className="text-sm text-gray-400">Team</p>
                        <p className="font-semibold">{project.team}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="neon-border rounded-lg p-6 cyber-gradient">
                  <h3 className="font-orbitron text-xl font-bold text-white mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className={`bg-${project.color}/20 text-${project.color} px-3 py-1 text-sm rounded border border-${project.color}/30`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact CTA */}
                <div className="neon-border rounded-lg p-6 cyber-gradient text-center">
                  <h3 className="font-orbitron text-xl font-bold text-white mb-4">Interested in Similar Work?</h3>
                  <p className="text-gray-300 mb-4">Let's discuss how I can help bring your project to life.</p>
                  <Link 
                    href="/#contact"
                    className="inline-flex items-center bg-gradient-to-r from-cyber-purple to-cyber-pink px-6 py-3 rounded neon-glow text-white font-semibold hover:scale-105 transform transition-all duration-300"
                  >
                    Get In Touch <ExternalLink className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}