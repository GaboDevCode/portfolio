import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "MoviePedia",
      description: "App Flutter de películas con Riverpod, sistema de caché eficiente y búsqueda en tiempo real. Arquitectura escalable y UX fluida.",
      tags: ["Flutter", "TheMoviedb", "Riverpood","go_router"],
      github: "https://github.com/GaboDevCode/MoviePedia",
      demo: "#",
      gradient: "from-primary to-secondary"
    },
     {
      title: "Pulse Task",
      description: "Pulse Task es una aplicación completa de gestión de proyectos y tareas diseñada para ayudarte a mantener organizados tus proyectos personales y profesionales.",
      tags: ["Flutter", "provider", "sqflite","flutter_local_notifications", "image_picker", "go_router"],
      github: "    https://github.com/GaboDevCode/Pulse-Task",
      demo: "#",
      gradient: "from-primary to-secondary"
    },




  ];

  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Mis <span className="bg-gradient-primary bg-clip-text text-transparent">Proyectos</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Una selección de proyectos que demuestran mis habilidades en desarrollo móvil
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow group overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-secondary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="secondary"
                        className="bg-muted text-foreground"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Código
                      </a>
                    </Button>
                    <Button 
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
