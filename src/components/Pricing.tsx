import { Button } from "@/components/ui/button";
import { Check, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Rápido",
    description: "Plantilla lista para usar en 24 horas",
    price: "Desde",
    priceAmount: "$99",
    priceUnit: "USD",
    icon: Zap,
    featured: false,
    features: [
      "Página de rifa responsiva",
      "Panel de administración",
      "Una rifa activa",
      "Soporte por WhatsApp",
      "Entrega en 24 horas",
    ],
  },
  {
    name: "Personalizado",
    description: "Desarrollo a medida para tu marca",
    price: "Desde",
    priceAmount: "$299",
    priceUnit: "USD",
    icon: Crown,
    featured: true,
    features: [
      "Diseño personalizado",
      "Panel de administración completo",
      "Múltiples rifas simultáneas",
      "Rifas con tiempo límite",
      "Números variables",
      "Actualizaciones incluidas",
      "Soporte prioritario",
      "Desarrollo en 2 semanas",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="precios" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Precios
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Inversión que se Paga Sola
          </h2>
          <p className="text-lg text-muted-foreground">
            Nuestros clientes generan más de $10,000 mensuales. 
            Tu inversión inicial se recupera rápidamente.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 border transition-all duration-300 ${
                plan.featured
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background border-border hover:border-foreground"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-8 px-3 py-1 bg-background text-foreground text-xs font-medium">
                  RECOMENDADO
                </div>
              )}

              <div className={`w-12 h-12 flex items-center justify-center mb-6 ${
                plan.featured ? "bg-background" : "bg-foreground"
              }`}>
                <plan.icon size={24} className={plan.featured ? "text-foreground" : "text-background"} />
              </div>

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.featured ? "text-background/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className={`text-sm ${plan.featured ? "text-background/70" : "text-muted-foreground"}`}>
                  {plan.price}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.priceAmount}</span>
                  <span className={`text-sm ${plan.featured ? "text-background/70" : "text-muted-foreground"}`}>
                    {plan.priceUnit}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className={`mt-0.5 flex-shrink-0 ${plan.featured ? "text-background" : "text-foreground"}`} />
                    <span className={`text-sm ${plan.featured ? "text-background/90" : "text-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.featured
                    ? "bg-background text-foreground hover:bg-background/90"
                    : ""
                }`}
                variant={plan.featured ? "secondary" : "default"}
              >
                Comenzar Ahora
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
