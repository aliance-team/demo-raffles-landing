import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-border mb-8 animate-fade-in">
            <Zap size={16} className="text-foreground" />
            <span className="text-sm font-medium">Solución rápida y profesional</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            Tu Sistema de Rifas Online
            <span className="block text-muted-foreground">Listo para Vender</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Quieres ganar dinero. Nosotros sabemos cómo hacerlo posible. 
            Bajo costo, máxima calidad, resultados comprobados.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold">+$10k</div>
              <div className="text-sm text-muted-foreground">Ingresos mensuales de clientes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold">24h</div>
              <div className="text-sm text-muted-foreground">Entrega ultra rápida</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold">100%</div>
              <div className="text-sm text-muted-foreground">Panel administrativo</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" className="w-full sm:w-auto text-base px-8">
              Comenzar Ahora
              <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8">
              Ver Demos
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
