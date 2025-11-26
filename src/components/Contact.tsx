import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MessageSquare, Twitter } from "lucide-react";

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "gabriel2712bocanegrat@gmail.com",
      href: "mailto:gabriel2712bocanegrat@gmail.com",
      color: "hover:text-secondary"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@GaboDevCode",
      href: "https://github.com/GaboDevCode",
      color: "hover:text-secondary"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: " Gabriel Eduardo",
      href: "https://www.linkedin.com/in/gabriel-eduardo-software-movil/",
      color: "hover:text-secondary"
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      value: "+1 5627005003",
      href: "https://wa.me/5627005003",
      color: "hover:text-secondary"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/20">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Conecta <span className="bg-gradient-primary bg-clip-text text-transparent">Conmigo</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              ¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {contactLinks.map((link, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow group"
              >
                <CardContent className="p-6">
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4"
                  >
                    <div className="p-3 rounded-lg bg-gradient-primary group-hover:scale-110 transition-transform duration-300">
                      <link.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{link.label}</p>
                      <p className={`text-lg font-medium ${link.color} transition-colors`}>
                        {link.value}
                      </p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Card className="bg-gradient-dark border-secondary/20">
              <CardContent className="p-8 space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold">
                  ¿Listo para comenzar tu proyecto?
                </h3>
                <p className="text-muted-foreground text-lg">
                  Envíame un mensaje y hablemos sobre tus ideas
                </p>
                <Button 
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-glow transition-all duration-300 hover:scale-105"
                  asChild
                >
                  <a href="mailto:gabriel2712bocanegrat@gmail.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Enviar Mensaje
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
