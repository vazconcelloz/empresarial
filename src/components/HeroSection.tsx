import videoImage from "@/assets/video.png";
import { ArrowRight, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";


import { useState, useRef } from "react";

const HeroSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const iframeRef = useRef(null);
  const scrollToForm = () => {
    document.getElementById("formulario-estudo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative bg-primary">
      <div className="container px-4 md:px-8 py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Video Side */}
          <div className="relative rounded-xl overflow-hidden h-52 md:h-64 lg:h-72 bg-primary-foreground/10 group">
            {showVideo ? (
              <>
                {!videoLoaded && (
                  <img
                    src={videoImage}
                    alt="Vídeo institucional FBN"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <iframe
                  ref={iframeRef}
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/GBSz2dReCKU?autoplay=1"
                  title="Vídeo institucional FBN"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full rounded-xl"
                  style={{ display: videoLoaded ? 'block' : 'none' }}
                  onLoad={() => setVideoLoaded(true)}
                ></iframe>
                <button
                  className="absolute top-2 right-2 z-10 bg-white/80 hover:bg-white rounded-full p-1 shadow-lg transition-colors"
                  onClick={() => { setShowVideo(false); setVideoLoaded(false); }}
                  aria-label="Fechar vídeo"
                  type="button"
                >
                  <X className="h-6 w-6 text-primary" />
                </button>
              </>
            ) : (
              <button
                type="button"
                className="absolute inset-0 w-full h-full cursor-pointer group"
                style={{ background: "transparent", padding: 0, border: 0 }}
                onClick={() => setShowVideo(true)}
                aria-label="Abrir vídeo"
              >
                <img
                  src={videoImage}
                  alt="Vídeo institucional FBN"
                  className="w-full h-full object-cover transition-opacity group-hover:opacity-80"
                />
                <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-primary-foreground/20 blur-md animate-pulse" />
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-primary-foreground/50 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary-foreground text-primary flex items-center justify-center shadow-lg animate-pulse group-hover:scale-110 transition-transform">
                    <Play className="h-7 w-7 fill-primary" />
                  </div>
                </div>
                <p className="absolute bottom-4 left-4 right-4 text-center text-primary-foreground font-heading font-bold text-lg md:text-xl">
                  Seguro empresarial não é tudo igual
                </p>
              </button>
            )}
          </div>

          {/* CTA Side */}
          <div className="text-primary-foreground text-center md:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold leading-tight">
              Seguro Empresarial
              <br />
              <span className="block text-primary-foreground/90">
                <strong>proteção completa para sua empresa</strong>
              </span>
            </h1>

            <p className="mt-4 text-primary-foreground/85 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Você investiu muito para conquistar uma carreira de sucesso! 
              <br />
              Deixe que a FBN proteja o que realmente importa para você!
              
              
            </p>

            <div className="mt-4 space-y-3 max-w-sm mx-auto md:mx-0">
              <Button
                size="lg"
                onClick={scrollToForm}
                className="w-full justify-between bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-heading font-bold text-base h-14 shadow-lg"
              >
                <span>Realizar estudo</span>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
