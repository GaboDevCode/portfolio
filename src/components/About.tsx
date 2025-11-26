import { Code2, Sparkles, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Código limpio y mantenible siguiendo las mejores prácticas"
    },
    {
      icon: Sparkles,
      title: "UI/UX Excellence",
      description: "Diseños modernos y experiencias de usuario excepcionales"
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Aplicaciones optimizadas para máximo rendimiento"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Sobre <span className="bg-gradient-primary bg-clip-text text-transparent">Mí</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Desarrollador móvil apasionado por crear aplicaciones que marcan la diferencia
            </p>
          </div>

          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                Soy un desarrollador móvil especializado en crear aplicaciones multiplataforma 
                de  calidad. Con experiencia en Flutter y desarrollo nativo, 
                me enfoco en entregar soluciones que combinan rendimiento excepcional con 
                diseños intuitivos.
              </p>
        
            </div>

            <div className="space-y-4">
              {highlights.map((item, index) => (
                <Card 
                  key={index}
                  className="bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow group"
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-gradient-primary group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
