import Image from "next/image";

type CardCollectionType = {
  image: string;
  altImage?: string;
  title: string;
  description: string;
};

const CardCollections = ({
  image,
  altImage,
  title,
  description,
}: CardCollectionType) => {
  return (
    <div
      className="w-[280px] h-[400px] lg:w-[300px] lg:h-[420px] group bg-white rounded-lg overflow-hidden hover:shadow-xl transition-all duration-500 cursor-pointer bg-card"
    >
      <div className="overflow-hidden relative w-full h-60">
         <Image
            src={image}
            alt={altImage ?? "Imagem ilustrativa"}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-125"
        />

        <div
          className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
      </div>

      <div className="px-2 py-9 sm:pl-4 sm:px-0">
        <h5 className="title-default text-2xl">{title}</h5>
        <p className="text-lg text-font-secondary mt-2 text-center">{description}</p>
      </div>
    </div>
  );
};

export default CardCollections;
