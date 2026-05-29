const steps = [
  {
    number: "01",
    title: "Contáctanos",
    description: "Cuéntanos sobre tu rifa y tus necesidades específicas.",
  },
  {
    number: "02",
    title: "Diseño y Desarrollo",
    description: "Creamos tu sistema personalizado o usas nuestra plantilla rápida.",
  },
  {
    number: "03",
    title: "Lanzamiento",
    description: "Tu sistema está listo. Comienza a vender de inmediato.",
  },
  {
    number: "04",
    title: "Gana Dinero",
    description: "Gestiona todo desde tu panel y ve crecer tus ingresos.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Proceso
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Cómo Funciona
          </h2>
          <p className="text-lg text-muted-foreground">
            En cuatro simples pasos tendrás tu sistema de rifas funcionando.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px bg-border" />
              )}
              
              <div className="relative z-10">
                <div className="text-6xl md:text-7xl font-bold text-secondary mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
