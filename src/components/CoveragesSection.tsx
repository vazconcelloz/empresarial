import { BriefcaseBusiness, ChartNoAxesColumn, Handshake, LayoutDashboard, ShieldCheck, CircleDollarSign, Clock, Package, Scale, HardHat, Leaf, Star, Banknote, CloudLightning, Settings, } from "lucide-react";

const coverages = [
  {
    icon: Package,
    title: "Riscos de produtos",
    description:
      "Problemas relacionados aos produtos vendidos, como defeitos, falhas de fabricação ou danos causados ao cliente, que podem gerar prejuízos e processos.",
  },
  {
    icon: Scale,
    title: "Riscos regulatórios",
    description:
      "Mudanças em leis, normas ou exigências legais que podem impactar o funcionamento da empresa ou gerar multas e penalidades.",
  },
  {
    icon: HardHat,
    title: "Riscos Trabalhistas",
    description:
      "Questões envolvendo funcionários, como processos trabalhistas, acidentes de trabalho ou descumprimento de obrigações legais.",
  },
  {
    icon: Leaf,
    title: "Riscos Ambientais",
    description:
      "Danos ao meio ambiente causados pela operação da empresa, podendo gerar multas, indenizações e impacto na imagem.",
  },
  {
    icon: Star,
    title: "Risco Reputacional",
    description:
      "Situações que afetam a imagem da empresa, como crises, reclamações públicas ou problemas com clientes.",
  },
  {
    icon: Banknote,
    title: "Riscos Financeiros",
    description:
      "Perdas relacionadas a fluxo de caixa, inadimplência, variações de mercado ou má gestão financeira.",
  },
  {
    icon: CloudLightning,
    title: "Riscos Naturais",
    description:
      "Eventos da natureza como enchentes, tempestades, incêndios naturais ou desastres que podem afetar a operação.",
  },
  {
    icon: Settings,
    title: "Riscos de Execução",
    description:
      "Falhas internas na operação, como erros de processos, atrasos, problemas logísticos ou má gestão de projetos.",
  },
];

const CoveragesSection = () => {
  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-10 bg-section-gray">
      <div className="container px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center text-primary mb-12">
          O que são <span className="text-primary">estes riscos?</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coverages.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-primary mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoveragesSection;
