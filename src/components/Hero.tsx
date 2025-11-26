import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-dark opacity-90" />
      
      {/* Animated gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(135deg, hsl(207, 98%, 31%), hsl(199, 92%, 66%), hsl(207, 98%, 31%))',
          backgroundSize: '200% 200%',
          animation: 'gradient 8s ease infinite',
        }}
      />

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Profile Image */}
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-50 animate-pulse" />
            <img 
              src={profileImage} 
              alt="Profile" 
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-secondary shadow-glow mx-auto"
            />
          </div>

          {/* Name & Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Eduardo Gabriel 
            </h1>
            <p className="text-2xl md:text-3xl text-secondary font-semibold">
              Mobile Developer
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Especializado en desarrollo móvil multiplataforma con Flutter y tecnologías nativas. 
              Creando experiencias móviles excepcionales.
            </p>
          </div>

       
          {/* Social Links */}
          <div className="flex gap-4 justify-center pt-4">
            <a 
              href="https://github.com/GaboDevCode" 
              className="p-3 rounded-full bg-card hover:bg-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/gabriel-eduardo-software-movil/" 
              className="p-3 rounded-full bg-card hover:bg-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:gabriel2712bocanegrat@gmail.com" 
              className="p-3 rounded-full bg-card hover:bg-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a 
              href="https://wa.me/5627005003" 
              className="p-3 rounded-full bg-card hover:bg-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
              aria-label="WhatsApp"
            >
              <MessageSquare className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-secondary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
