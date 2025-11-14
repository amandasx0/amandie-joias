import SmallCard from "../SmallCard";
import Layout from "../Layout";

const cards = [
  {
    image: "/assets/icon-sparkler.png",
    altImage: "Icone de brilho",
    title: "Qualidade Premium",
    description: "Semijoias folheadas a ouro com garantia de qualidade",
  },
  {
    image: "/assets/icon-heart.png",
    altImage: "Icone de coração",
    title: "Design Exclusivo",
    description: "Peças únicas e elegantes para todas as ocasiões",
  },
  {
    image: "/assets/icon-shield.png",
    altImage: "Icone de garantia",
    title: "Garantia",
    description: "Compromisso com a satisfação e durabilidade",
  },
];

const AboutSection = () => {
  return (
    <div id="about" className="bg-background-secondary">
      <Layout>
        <div className="flex flex-col items-center py-24 gap-4">
          <h2 className="title-default text-5xl px-4 sm:px-0">Sobre a Amandiê</h2>
          <p className="text-2xl text-font-secondary text-center w-[90%] lg:w-[50%] leading-9 mt-6">
            A Amandiê Joias nasceu da paixão por selecionar semijoias que
            realçam a beleza natural de cada mulher. Cada peça é escolhida com
            cuidado para garantir elegância, qualidade e a sofisticação que você
            merece.
          </p>

          <div className="flex items-center gap-6 mt-10 flex-wrap justify-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D9A441] to-[#E7C67B] shadow-lg" />
              <p className="text-lg text-font-primary font-medium">
                Folheadas a Ouro
              </p>
            </div>
            <span className="text-font-secondary text-2xl hidden sm:block">•</span>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#DDE7F3] to-[#C0CDDA] shadow-lg" />
              <p className="text-lg text-font-primary font-medium">
                Folheadas a Prata
              </p>
            </div>
          </div>

          <div className="flex gap-16 mt-10 flex-wrap justify-center">
            {cards.map((item) => (
              <SmallCard
                key={item.title}
                isWhite={false}
                image={item.image}
                altImage={item.altImage}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default AboutSection;
