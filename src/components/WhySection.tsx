import { Flame, Headset, HandCoins, Building2, ShieldCheck, Users, RefreshCcw } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Proteção sob \n medida",
    description: "O mercado oferece soluções genéricas. Nós entregamos soluções alinhadas ao seu risco real de acordo com a sua operação.",
  },
  {
    icon: RefreshCcw,
    title: "Continuidade do\n negócio",
    description: "Imprevistos acontecem, mas com a FBN, sua empresa tem a garantia de continuidade, minimizando interrupções e mantendo a confiança dos clientes e parceiros.",
  },
  {
    icon: Building2,
    title: "Redução de prejuízos \n financeiros",
    description: "Cobrimos desde danos materiais até responsabilidades legais, protegendo o caixa da sua empresa contra perdas inesperadas."
  },
  {
    icon: Headset,
    title: "Suporte \n especializado",
    description: "Somos especialistas em seguro empresarial, protegendo negócios de diferentes segmentos e portes.",
  },
];

const WhySection = () => {
  return (
    <section className="pt-0 pb-13 md:pt-1 md:pb-24 bg-background">
      <div className="container px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center text-foreground">
          Como a <span className="text-primary">FBN</span> protege sua empresa contra estes riscos?
        </h2>


        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-sm font-heading font-bold text-foreground leading-snug whitespace-pre-line">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
