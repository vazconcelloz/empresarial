import logoDuppsD from "@/assets/Logo-Dupps-D_jusyBs.png";
import logoHurst from "@/assets/Logo-Hurst-TR0wTZQS.png";
import logoLAAV from "@/assets/Logo-LAAV-CtU1AQMf.png";
import logoMKT4U from "@/assets/Logo-MKT4U-BB6KOChQ.png";
import logoFrison from "@/assets/Logo-Frison.png";
import logoLenvie from "@/assets/Logo-Lenvie.png";
import logoSpecialist from "@/assets/Logo-Specialist.jpg";
import logoTransripoli from "@/assets/transripoli-logo.png";
import logoGio from "@/assets/Logo-GIO.png";
import logoMedassist from "@/assets/Logo-Medassist.png";
import logoOralunic from "@/assets/Logo-Oralunic.png";
import logoSorridents from "@/assets/Logo-Sorridents.png";

type ClientLogo = {
  name: string;
  logo: string;
  logoClassName?: string;
};

const clientsRow1: ClientLogo[] = [
  { name: "Dupps D", logo: logoDuppsD },
  { name: "Hurst", logo: logoHurst },
  { name: "LAAV", logo: logoLAAV, logoClassName: "max-h-24 md:max-h-32 -translate-y-4 md:-translate-y-8" },
  { name: "MKT4U", logo: logoMKT4U },
  { name: "Frison", logo: logoFrison },
  { name: "GIO", logo: logoGio },
  { name: "Medassist", logo: logoMedassist, logoClassName: "max-h-16 md:max-h-20" },
];

const clientsRow2: ClientLogo[] = [
  { name: "Lenvie", logo: logoLenvie, logoClassName: "max-h-8 md:max-h-10" },
  { name: "Specialist", logo: logoSpecialist, logoClassName: "max-h-24 md:max-h-32 -translate-y-4 md:-translate-y-8" },
  { name: "Transripoli", logo: logoTransripoli },
  { name: "Oralunic", logo: logoOralunic },
  { name: "Sorridents", logo: logoSorridents },
];

const MarqueeRow = ({ clients, direction }: { clients: ClientLogo[]; direction: "left" | "right" }) => {
  const tripled = [...clients, ...clients, ...clients];
  const animationClass = direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="relative w-full overflow-visible py-2 [touch-action:pan-y]">
      <div className={`flex min-w-max will-change-transform ${animationClass}`}>
        {tripled.map((client, index) => (
          <div
            key={`${client.name}-${index}`}
            className={`grid place-items-center h-20 md:h-24 w-44 mr-8 md:mr-10 p-3 shrink-0 overflow-visible ${client.name === 'Alem do Olhar' ? '-ml-6 mr-20 md:mr-32 -mb-16 md:-mb-20 -translate-y-2 md:-translate-y-4' : ''}`}
          >
            <img
              src={client.logo}
              alt={`Logo ${client.name}`}
              className={`max-h-12 md:max-h-14 w-auto max-w-full object-contain object-center ${client.logoClassName ?? ""}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientsSection = () => {
  return (
    <section className="-mt-4 md:-mt-8 pt-0 pb-16 md:pt-2 md:pb-24 bg-background overflow-x-clip">
      <div className="container px-4 md:px-8 mb-6 md:mb-8 text-center">
        <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          Empresas que <span className="text-primary">confiam na FBN</span>
        </h3>
      </div>
      <MarqueeRow clients={clientsRow1} direction="left" />
      <MarqueeRow clients={clientsRow2} direction="right" />
    </section>
  );
};

export default ClientsSection;
