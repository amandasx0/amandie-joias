"use client";
import Button from "../Button";
import Layout from "../Layout";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
     if (section) {
      const isMobile = window.innerWidth < 1024;
      section.scrollIntoView({
        behavior: "smooth",
        block: isMobile ? "start" : "center"
      });
    }
  };

  return (
    <>
      <div className="py-20 sm:min-h-screen w-full overflow-x-hidden bg-cover bg-center flex flex-col items-center justify-center bg-[linear-gradient(rgba(255,255,255,0.75),rgba(255,255,255,0.75)),url('/assets/banner-home.jpg')]">
        <Layout>
          <div className="flex flex-col items-center">
            <h1 className="title-default px-4 sm:px-0">Elegância em Cada Detalhe</h1>
            <p className="text-2xl mt-8 max-w-2xl text-center text-font-secondary px-4 sm:px-0">
              Descubra a coleção Amandiê: semijoias delicadas e sofisticadas que
              realçam sua beleza natural
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8 sm:flex-nowrap">
              <Button shadow onClick={() => scrollToSection("collection")}>
                Ver Coleção
              </Button>
              <Button
                variant="outlined"
                onClick={() => scrollToSection("contact")}
              >
                Fale Conosco
              </Button>
            </div>

            <div className="hidden animate-bounce absolute sm:bottom-10 sm:block">
              <div className="w-6 h-10 border-2 border-primary-400 rounded-full p-2">
                <div className="w-1 h-3 bg-primary-400 rounded-full animate-pulse ml-[1px]" />
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </>
  );
};

export default HeroSection;
