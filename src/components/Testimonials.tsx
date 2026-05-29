import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "En mi primer mes generé más de $8,000 vendiendo rifas. El sistema es increíblemente fácil de usar.",
    author: "María González",
    role: "Emprendedora",
    stars: 5,
  },
  {
    quote: "La entrega fue rapidísima y el soporte excelente. Mi negocio de rifas despegó desde el día uno.",
    author: "Carlos Mendoza",
    role: "Organizador de Rifas",
    stars: 5,
  },
  {
    quote: "El panel de administración me permite gestionar todo sin complicaciones. Lo recomiendo 100%.",
    author: "Ana Rodríguez",
    role: "Empresaria",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Lo que Dicen Nuestros Clientes
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 border border-border hover:border-foreground transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" className="text-foreground" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div>
                <div className="font-semibold">{testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
