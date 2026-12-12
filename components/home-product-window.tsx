import Image from "next/image";
import { productExamples } from "@/lib/product-examples";

export function HomeProductWindow({ example }: { example: keyof typeof productExamples }) {
  const { photo, sample, alt, caption } = productExamples[example];
  return (
    <figure className={`home-product-window home-product-window--${example}`}>
      <Image className="home-product-window__photo" src={photo} alt="" width={1280} height={853} unoptimized />
      <Image className="home-product-window__sample" src={sample} alt={alt} width={1440} height={900} unoptimized />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
