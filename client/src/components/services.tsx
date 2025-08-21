import { Code, Smartphone, Brain, Cloud, Link, Shield, Check } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Full-stack web applications with modern frameworks. React, Node.js, Python, and cutting-edge technologies.",
    color: "cyber-cyan",
    features: ["Responsive Design", "API Integration", "Database Design", "Performance Optimization"]
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications with seamless user experiences and robust functionality.",
    color: "cyber-pink",
    features: ["iOS & Android", "React Native", "UI/UX Design", "App Store Deployment"]
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent solutions powered by machine learning algorithms and artificial intelligence frameworks.",
    color: "cyber-green",
    features: ["Neural Networks", "Data Analysis", "Computer Vision", "NLP Processing"]
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and DevOps solutions for modern application deployment and management.",
    color: "cyber-purple",
    features: ["AWS/Azure/GCP", "Docker & Kubernetes", "CI/CD Pipelines", "Monitoring & Scaling"]
  },
  {
    icon: Link,
    title: "Blockchain Development",
    description: "Decentralized applications and smart contracts built on secure blockchain networks.",
    color: "cyber-cyan",
    features: ["Smart Contracts", "DApp Development", "Web3 Integration", "Token Creation"]
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security audits, penetration testing, and secure application development practices.",
    color: "cyber-pink",
    features: ["Security Audits", "Penetration Testing", "Secure Coding", "Vulnerability Assessment"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6" data-testid="services-section">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6" data-testid="services-title">
            <span className="text-cyber-purple">SERVICES</span>
            <span className="text-white">.EXE</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-testid="services-description">
            Advanced programming solutions engineered for the digital age
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.title}
                className="neon-border rounded-lg p-6 cyber-gradient hover:scale-105 transform transition-all duration-300 group"
                data-testid={`service-card-${index}`}
              >
                <div className={`text-${service.color} text-4xl mb-4 group-hover:animate-pulse`} data-testid={`service-icon-${index}`}>
                  <IconComponent className="w-10 h-10" />
                </div>
                <h3 className="font-orbitron text-2xl font-bold text-white mb-4" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed" data-testid={`service-description-${index}`}>
                  {service.description}
                </p>
                <ul className="text-sm text-cyber-green space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center" data-testid={`service-feature-${index}-${featureIndex}`}>
                      <Check className="w-4 h-4 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
