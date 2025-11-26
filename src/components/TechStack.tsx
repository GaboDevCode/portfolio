import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Smartphone, Database } from "lucide-react";

// Import tech logos
import flutterLogo from "@/assets/icons/flutter.svg";
import dartLogo from "@/assets/icons/dart.svg";
import reactLogo from "@/assets/icons/react.svg";
import kotlinLogo from "@/assets/icons/kotlin.svg";
import swiftLogo from "@/assets/icons/swift.svg";
import typescriptLogo from "@/assets/icons/typescript.svg";
import javascriptLogo from "@/assets/icons/javascript.svg";
import htmlLogo from "@/assets/icons/html.svg";
import cssLogo from "@/assets/icons/css.svg";
import nodejsLogo from "@/assets/icons/nodejs.svg";
import pythonLogo from "@/assets/icons/python.svg";
import firebaseLogo from "@/assets/icons/firebase.svg";
import dockerLogo from "@/assets/icons/docker.svg";
import postgresqlLogo from "@/assets/icons/postgresql.svg";
import mongodbLogo from "@/assets/icons/mongodb.svg";
import graphqlLogo from "@/assets/icons/graphql.svg";
import composeLogo from "@/assets/icons/compose.svg";

const TechStack = () => {
  const frontendTools = [
    { name: "Flutter", logo: flutterLogo },
    { name: "Dart", logo: dartLogo },
    { name: "React Native", logo: reactLogo },
    { name: "Jetpack Compose", logo: composeLogo },
    { name: "Swift", logo: swiftLogo },
    { name: "Kotlin", logo: kotlinLogo },
    { name: "TypeScript", logo: typescriptLogo },
    { name: "JavaScript", logo: javascriptLogo },
    { name: "HTML", logo: htmlLogo },
    { name: "CSS", logo: cssLogo },
  ];

  const backendTools = [
    { name: "Node.js", logo: nodejsLogo },
    { name: "Python", logo: pythonLogo },
    { name: "Firebase", logo: firebaseLogo },
    { name: "Docker", logo: dockerLogo },
    { name: "PostgreSQL", logo: postgresqlLogo },
    { name: "MongoDB", logo: mongodbLogo },
    { name: "GraphQL", logo: graphqlLogo },
  ];

  const TechItem = ({ name, logo }: { name: string; logo: string }) => (
    <div className="group flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-secondary transition-all duration-300 hover:shadow-glow hover:scale-105">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300" />
        <img 
          src={logo} 
          alt={name}
          className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <span className="text-sm font-medium text-foreground text-center group-hover:text-secondary transition-colors">
        {name}
      </span>
    </div>
  );

  return (
    <section id="stack" className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Tech <span className="bg-gradient-primary bg-clip-text text-transparent">Stack</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tecnologías y herramientas que domino para desarrollo móvil
            </p>
          </div>

          {/* Tech Stack Tabs */}
          <Tabs defaultValue="frontend" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 bg-card">
              <TabsTrigger 
                value="frontend"
                className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Smartphone className="mr-2 h-4 w-4" />
                Frontend
              </TabsTrigger>
              <TabsTrigger 
                value="backend"
                className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Database className="mr-2 h-4 w-4" />
                Backend
              </TabsTrigger>
            </TabsList>

            <TabsContent value="frontend" className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {frontendTools.map((tool, index) => (
                  <TechItem key={index} name={tool.name} logo={tool.logo} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="backend" className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {backendTools.map((tool, index) => (
                  <TechItem key={index} name={tool.name} logo={tool.logo} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
