import CardCollection from "../CardCollection";
import Layout from "../Layout";

const collection = [
  {
    image: "/assets/bracelet.jpg",
    altImage: "Imagem de uma pulseira",
    title: "Pulseiras",
    description: "Delicadas e versáteis para todos os momentos",
  },
  {
    image: "/assets/earring.jpg",
    altImage: "Imagem de brinco",
    title: "Brincos",
    description: "Elegância que ilumina seu rosto",
  },
  {
    image: "/assets/lanyard.jpg",
    altImage: "Imagem de cordão",
    title: "Cordões",
    description: "Sofisticação em cada fio",
  },
  {
    image: "/assets/charm.jpg",
    altImage: "Imagem de berloques",
    title: "Berloques",
    description: "Personalize suas joias com estilo",
  },
];

const CollectionSection = () => {
  return (
    <div id="collection" className="bg-background-primary ">
      <Layout>
        <div className="flex flex-col items-center py-24 gap-4">
          <h2 className="title-default text-5xl">Nossa Coleção</h2>
          <p className="text-2xl text-font-secondary text-center px-4 sm:px-0">
            Peças cuidadosamente selecionadas para realçar sua beleza e estilo
          </p>

          <div className="flex flex-wrap gap-10 mt-10 justify-center">
            {collection.map((item) => (
              <CardCollection
                key={item.title}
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

export default CollectionSection;
