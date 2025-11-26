import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container px-4">
        <div className="text-center space-y-4">
       <p className="text-sm text-muted-foreground">
  {new Date().getFullYear()} Mobile Developer <Heart className="inline h-4 w-4 text-secondary fill-secondary" /> <span className="text-secondary font-semibold">Todos los derechos reservados.</span>
</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
