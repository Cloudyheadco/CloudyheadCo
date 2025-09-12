import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertBookingInquirySchema, type InsertBookingInquiry } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Rocket } from "lucide-react";
import { SiLinkedin, SiGithub, SiX, SiDiscord } from "react-icons/si";

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<InsertBookingInquiry>({
    resolver: zodResolver(insertBookingInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      project: "",
      budget: "",
      timeline: "",
      message: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: InsertBookingInquiry) => {
      const response = await apiRequest("POST", "/api/booking", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Submitted!",
        description: "Thank you! We will contact you soon to discuss your project.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBookingInquiry) => {
    console.log("Form submission data:", data);
    console.log("Form validation status:", form.formState.isValid);
    console.log("Form errors:", form.formState.errors);
    bookingMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 px-6" data-testid="contact-section">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6" data-testid="contact-title">
            <span className="text-cyber-pink">CONNECT</span>
            <span className="text-white">.NET</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-testid="contact-description">
            Initialize secure connection to the cyber realm
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="neon-border rounded-lg p-6 cyber-gradient" data-testid="contact-info">
              <h3 className="font-orbitron text-2xl font-bold text-cyber-cyan mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <div className="w-12 h-12 bg-cyber-purple/20 rounded-lg flex items-center justify-center">
                    <Mail className="text-cyber-purple text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold">cloudyheadco@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-cyber-green/20 rounded-lg flex items-center justify-center">
                    <Phone className="text-cyber-green text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white font-semibold">765-357-1063</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-location">
                  <div className="w-12 h-12 bg-cyber-cyan/20 rounded-lg flex items-center justify-center">
                    <MapPin className="text-cyber-cyan text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-semibold">Neo Tokyo, Cyber District</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-hours">
                  <div className="w-12 h-12 bg-cyber-pink/20 rounded-lg flex items-center justify-center">
                    <Clock className="text-cyber-pink text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Hours</p>
                    <p className="text-white font-semibold">24/7 Digital Availability</p>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-cyber-cyan/30">
                <h4 className="font-orbitron text-lg font-bold text-white mb-4">Social Networks</h4>
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-cyber-cyan/20 rounded-lg flex items-center justify-center text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-dark transition-all duration-300"
                    data-testid="social-linkedin"
                  >
                    <SiLinkedin />
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-cyber-purple/20 rounded-lg flex items-center justify-center text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all duration-300"
                    data-testid="social-github"
                  >
                    <SiGithub />
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-cyber-green/20 rounded-lg flex items-center justify-center text-cyber-green hover:bg-cyber-green hover:text-cyber-dark transition-all duration-300"
                    data-testid="social-twitter"
                  >
                    <SiX />
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-cyber-pink/20 rounded-lg flex items-center justify-center text-cyber-pink hover:bg-cyber-pink hover:text-white transition-all duration-300"
                    data-testid="social-discord"
                  >
                    <SiDiscord />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Booking Form */}
          <div id="booking">
            <div className="neon-border rounded-lg p-6 cyber-gradient" data-testid="booking-form-container">
              <h3 className="font-orbitron text-2xl font-bold text-cyber-green mb-6">Book Consultation</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="booking-form">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-cyber-cyan">Name</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="Enter your name"
                              className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan"
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-cyber-cyan">Email</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              type="email"
                              placeholder="your@email.com"
                              className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-cyber-cyan">Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan" data-testid="select-service">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-cyber-darker border-cyber-cyan/30">
                            <SelectItem value="web-development">Web Development</SelectItem>
                            <SelectItem value="mobile-apps">Mobile Apps</SelectItem>
                            <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                            <SelectItem value="automated-tasks">Automated Tasks</SelectItem>
                            <SelectItem value="retainment">Retainment Solutions</SelectItem>
                            <SelectItem value="squarespace-design">SquareSpace Design</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="project"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-cyber-cyan">Project Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan" data-testid="select-project">
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-cyber-darker border-cyber-cyan/30">
                            <SelectItem value="new-project">New Project</SelectItem>
                            <SelectItem value="existing-upgrade">Existing Project Upgrade</SelectItem>
                            <SelectItem value="consultation">Consultation Only</SelectItem>
                            <SelectItem value="maintenance">Maintenance & Support</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-cyber-cyan">Budget Range</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan" data-testid="select-budget">
                                <SelectValue placeholder="Select budget" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-cyber-darker border-cyber-cyan/30">
                              <SelectItem value="1k-5k">$1K - $5K</SelectItem>
                              <SelectItem value="5k-10k">$5K - $10K</SelectItem>
                              <SelectItem value="10k-25k">$10K - $25K</SelectItem>
                              <SelectItem value="25k-50k">$25K - $50K</SelectItem>
                              <SelectItem value="50k+">$50K+</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-cyber-cyan">Timeline</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan" data-testid="select-timeline">
                                <SelectValue placeholder="Select timeline" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-cyber-darker border-cyber-cyan/30">
                              <SelectItem value="asap">ASAP</SelectItem>
                              <SelectItem value="1-3months">1-3 Months</SelectItem>
                              <SelectItem value="3-6months">3-6 Months</SelectItem>
                              <SelectItem value="6months+">6+ Months</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-cyber-cyan">Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field}
                            rows={4}
                            placeholder="Describe your project requirements, goals, and any specific technologies you prefer..."
                            className="bg-cyber-darker border-cyber-cyan/30 text-white focus:border-cyber-cyan resize-none"
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-cyber-green to-cyber-cyan px-8 py-4 rounded-lg neon-glow text-cyber-dark font-bold text-lg hover:scale-105 transform transition-all duration-300"
                    disabled={bookingMutation.isPending}
                    data-testid="submit-button"
                    style={{ position: 'relative', zIndex: 10 }}
                  >
                    <Rocket className="mr-2 w-5 h-5" />
                    {bookingMutation.isPending ? "Processing..." : "Initialize Project"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
