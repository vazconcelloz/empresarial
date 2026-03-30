import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "O que é o seguro empresarial?",
    answer: `É um seguro que protege empresas contra diversos riscos, como incêndio, roubo, danos elétricos, responsabilidade civil, entre outros, garantindo a continuidade do negócio em situações adversas.`,
  },
  {
    question: "Quem deve contratar o seguro empresarial?",
    answer:
      "Toda empresa, independentemente do porte ou segmento, que deseja proteger seu patrimônio, funcionários e operações contra imprevistos e prejuízos financeiros.",
  },
  {
    question: "Quais coberturas o seguro empresarial pode oferecer?",
    answer:
      "O seguro empresarial pode incluir coberturas para incêndio, roubo, danos elétricos, responsabilidade civil, perda de faturamento, entre outras, conforme a necessidade da empresa.",
  },
  {
    question: "É possível personalizar as coberturas do seguro?",
    answer:
      "Sim! O seguro empresarial pode ser personalizado de acordo com o perfil e as necessidades específicas de cada empresa, garantindo proteção sob medida.",
  },
  {
    question: "Como acionar o seguro em caso de sinistro?",
    answer:
      "Não necessariamente. Em muitos casos, a cobertura começa após a contratação, conforme as condições da apólice. Clique em [CTA_ESTUDO] para entender como funciona a carência e a retroatividade no seu caso específico.",
  },
];

const FAQSection = () => {
  const scrollToForm = () => {
    document.getElementById("formulario-estudo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-8 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center text-foreground mb-4">
          Perguntas <span className="text-primary">Frequentes</span>
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Tire suas dúvidas antes de realizar seu estudo.
        </p>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index + 1}`}>
              <AccordionTrigger className="text-left font-semibold text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {faq.answer.split("[CTA_ESTUDO]").map((part, partIndex, allParts) => (
                  <span key={`${faq.question}-part-${partIndex}`}>
                    <span className="whitespace-pre-line">{part}</span>
                    {partIndex < allParts.length - 1 && (
                      <Button variant="link" className="h-auto p-0 align-baseline font-semibold" onClick={scrollToForm}>
                        Realizar estudo
                      </Button>
                    )}
                  </span>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
