import { 
  Zap, 
  Shield, 
  Smartphone, 
  BarChart3, 
  Clock, 
  Layers,
  RefreshCw,
  Settings
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Entrega Ultrarrápida",
    description: "Sistema listo en 24 horas o desarrollo personalizado en 2 semanas.",
  },
  {
    icon: Shield,
    title: "Sin Comisiones",
    description: "Todos los pagos van directo a tu cuenta. Tú ganas, no nosotros.",
  },
  {
    icon: Smartphone,
    title: "Diseño Responsivo",
    description: "Tu página se ve perfecta en cualquier dispositivo.",
  },
  {
    icon: BarChart3,
    title: "Panel de Control",
    description: "Administra rifas, clientes y ventas desde un solo lugar.",
  },
  {
    icon: Clock,
    title: "Rifas con Tiempo Límite",
    description: "Crea urgencia con sorteos de tiempo limitado.",
  },
  {
    icon: Layers,
    title: "Múltiples Rifas",
    description: "Gestiona varias rifas simultáneas sin complicaciones.",
  },
  {
    icon: RefreshCw,
    title: "Actualizaciones Incluidas",
    description: "Mantén tu página actualizada cuando lo necesites.",
  },
  {
    icon: Settings,
    title: "Números Variables",
    description: "Configura la cantidad de boletos según tu necesidad.",
  },
];

const Features = () => {
  return (
    <section id="caracteristicas" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Características
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Todo lo que Necesitas para Vender
          </h2>
          <p className="text-lg text-muted-foreground">
            Herramientas profesionales diseñadas para maximizar tus ventas 
            y simplificar la gestión de tus rifas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 bg-background border border-border hover:border-foreground transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-12 h-12 bg-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon size={24} className="text-background" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
