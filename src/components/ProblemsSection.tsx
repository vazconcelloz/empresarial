
import matrizRisco from "@/assets/Matriz de Riscos - Empresarial.jpg";

const ProblemsSection = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-8 md:pt-16 md:pb-10 bg-muted/30 border-t border-border/60">
      <div className="container px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="md:w-2/3 w-full max-w-3xl mx-auto md:mx-0 text-center md:text-left">
            <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
              Estudo de
            </p>
            <p className="text-sm md:text-base font-heading font-semibold text-primary"></p>
            <h2 className="mt-2 text-2xl md:text-3xl font-heading font-bold text-foreground">
              Matriz de Risco
            </h2>
            <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
              Na FBN, realizamos o <span className="text-primary">mapeamento individualizado e minucioso de todos os riscos operacionais da sua empresa</span>, desenvolvendo um estudo exclusivo para blindar o seu negócio contra quaisquer imprevistos.
            </p>

            <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
              Com mais de 30 anos de mercado, possuímos o <span className="text-primary">know-how</span> necessário para oferecer soluções que realmente importam para o seu crescimento.
            </p>

            <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
              Além disso nossa consultoria garante sempre o melhor custo-benefício, <span className="text-primary">realizando análises comparativas com as principais seguradoras do</span> necessários para oferecer soluções que realmente importam para o seu crescimento.
            </p>

          </div>
          <div className="md:w-1/3 w-full flex justify-start mt-8 md:mt-0 md:pl-0">
            <img
              src={matrizRisco}
              alt="Matriz de Risco Empresarial"
              className="rounded-lg shadow-lg max-w-lg w-full h-auto object-contain border border-border bg-background"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 md:h-14 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
};

export default ProblemsSection;