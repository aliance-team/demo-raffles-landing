import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 md:py-32 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
            ¿Listo para Empezar a Ganar?
          </h2>
          <p className="text-lg md:text-xl text-background/70 max-w-2xl mx-auto mb-10">
            No esperes más. Cada día sin tu sistema de rifas es dinero que dejas de ganar.
            Contáctanos ahora y comienza tu camino hacia el éxito.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto text-base px-8 bg-background text-foreground hover:bg-background/90"
            >
              Comenzar Ahora
              <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto text-base px-8 border-background/30 text-background hover:bg-background/10"
            >
              Contactar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
