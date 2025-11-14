import Link from "next/link";
import Image from "next/image";

type SmallCardType = {
  image: string;
  altImage: string;
  title: string;
  description: string;
  isWhite: boolean;
  link?: string;
};

const SmallCard = ({
  image,
  altImage,
  title,
  description,
  isWhite,
  link,
}: SmallCardType) => {
  const variant = `w-[310px] h-[210px] lg:w-[340px] lg:h-[240px] group rounded-lg flex flex-col justify-center items-center p-2 gap-2 ${
    isWhite
      ? "bg-white shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
      : "bg-background-secondary hover:bg-hover-bege"
  }`;

  const content = (
    <div className={variant}>
      <div className="bg-[#d791421a] w-18 h-18 rounded-full p-5">
        <Image src={image} alt={altImage} width={30} height={30} />
      </div>
      <h5 className="text-xl font-semibold font-playfair text-font-primary my-2">
        {title}
      </h5>
      <p className="text-font-secondary text-center text-base">{description}</p>
    </div>
  );

  return isWhite && link ? <Link href={link} target="_blank">{content}</Link> : content;
};

export default SmallCard;
