import Button from "../Button";
import SmallCard from "../SmallCard";
import Image from "next/image";
import Link from "next/link";
import Layout from "../Layout";

const WhatsApp =
  "https://wa.me/5521977064010?text=Ol%C3%A1%20gostaria%20de%20ver%20o%20catalogo%20disponivel";

const cards = [
  {
    image: "/assets/icon-phone.png",
    altImage: "Icone de telefone",
    title: "WhatsApp",
    description: "Atendimento direto",
    link: WhatsApp,
  },
  {
    image: "/assets/icon-instagram.png",
    altImage: "Icone do instagram",
    title: "Instagram",
    description: "@amandiejoias",
    link: "https://www.instagram.com/amandiejoias",
  },
  {
    image: "/assets/icon-email.png",
    altImage: "Icone do email",
    title: "Email",
    description: "Fale com a gente",
    link: "#email",
  },
];

const ContactSection = () => {
  return (
    <div className="bg-background-primary" id="contact">
      <Layout>
        <div className="flex flex-col items-center py-24 gap-4">
          <h2 className="title-default text-5xl px-4 sm:px-0">Entre em Contato</h2>
          <p className="text-2xl text-font-secondary text-center mt-2 px-4 sm:px-0">
            Fique à vontade para nos contatar através de nossas redes sociais ou
            WhatsApp
          </p>

          <div className="flex gap-16 mt-10 mb-10 flex-wrap justify-center">
            {cards.map((item) => (
              <SmallCard
                isWhite={true}
                key={item.title}
                image={item.image}
                altImage={item.altImage}
                title={item.title}
                description={item.description}
                link={item.link}
              />
            ))}
          </div>
          <Link
            href="https://wa.me/5521977064010?text=Ol%C3%A1%20gostaria%20de%20ver%20o%20catalogo%20disponivel"
            target="_blank"
          >
            <Button>
              <div className="flex gap-3 items-center">
                <Image
                  src="/assets/icon-phone-white.png"
                  alt="Ícone de telefone"
                  width={22}
                  height={22}
                  className="h-auto"
                />
                Fale Conosco pelo WhatsApp
              </div>
            </Button>
          </Link>
        </div>
      </Layout>
    </div>
  );
};

export default ContactSection;
