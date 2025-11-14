"use client";
import Image from "next/image";
import Layout from "../Layout";

const Footer = () => {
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
  const variantText = "text-primary-100 text-base font-roboto mt-4";

  return (
    <div className="bg-background-dark ">
      <Layout>
        <div className="pt-12 pb-12 gap-4 flex-wrap items-center lg:flex justify-between sm:pt-24">
          <div className="flex items-center flex-col gap-2 lg:items-start">
            <Image
              src={"/assets/logo.png"}
              alt="Imagem da Logo"
              width={128}
              height={128}
            />
            <p className={`${variantText} px-4 sm:px-0`}>
              Elegância em cada detalhe. Semijoias que realçam sua beleza.
            </p>
          </div>
          <div className="border-t border-background-secondary w-60 mt-4 lg:border-t-0 ml-5 sm:ml-0 lg:mt-0">
            <h5 className="text-xl font-semibold font-playfair text-background-secondary mt-2 lg:mt-0">
              Links Rápidos
            </h5>
            <p
              className={`${variantText} cursor-pointer hover:text-primary-200`}
              onClick={() => scrollToSection("collection")}
            >
              Coleção
            </p>
            <p
              className={`${variantText} cursor-pointer hover:text-primary-200`}
              onClick={() => scrollToSection("about")}
            >
              Sobre
            </p>
            <p
              className={`${variantText} cursor-pointer hover:text-primary-200`}
              onClick={() => scrollToSection("contact")}
            >
              Contato
            </p>
          </div>
          <div className="border-t border-background-secondary w-60 mt-4 ml-5 sm:ml-0 lg:border-t-0 lg:mt-0">
            <h5 className="text-xl font-semibold font-playfair text-background-secondary mt-2 lg:mt-0">
              Contato
            </h5>
            <div className="flex gap-2 items-end">
              <Image
                src={"/assets/icon-phone.png"}
                alt="Icone de telefone"
                width={40}
                height={40}
                className="w-6 h-6 object-contain"
              />
              <p className={variantText}>WhatsApp: (21) 97706-4010</p>
            </div>
            <div className="flex items-end gap-2 mt-1">
              <Image
                src={"/assets/icon-instagram.png"}
                alt="Icone do Instagram"
                width={40}
                height={40}
                className="w-6 h-6 object-contain"
              />
              <p className={variantText}>@amaindejoias</p>
            </div>
            <div className="flex gap-2 items-end mt-1">
              <Image
                src={"/assets/icon-email.png"}
                alt="Icone de email"
                width={40}
                height={40}
                className="w-6 h-6 object-contain"
              />
              <p className={variantText}>contato@amaindejoias.com.br</p>
            </div>
          </div>
        </div>
        <div className="h-[1px] bg-background-secondary opacity-50 mx-4 sm:mx-0" />
        <p className="text-center py-6 text-primary-100 px-4 sm:px-0">© 2025 Amandiê Joias. Todos os direitos reservados.</p>
      </Layout>
    </div>
  );
};

export default Footer;
