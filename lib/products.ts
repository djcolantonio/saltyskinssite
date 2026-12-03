export type Product = {
  slug: string;
  name: string;
  price: number;
  image: string;
  /** Optional back-of-garment photo, shown on hover and on the product page. */
  backImage?: string;
  blurb?: string;
  sizes: string[];
};

const SIZES = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  {
    slug: "burn-for-something-hoodie",
    name: "Burn For Something Hoodie",
    price: 70,
    image: "/images/products/burn-for-something-hoodie-front.jpg",
    backImage: "/images/products/burn-for-something-hoodie-back.jpg",
    blurb:
      "A sun-faded, paint-flecked hoodie in washed sage. A small gold flame on the chest, and on the back a lit match rising from a Salty Skins matchbox, wrapped in hibiscus beneath a crescent moon. Burn for something.",
    sizes: SIZES,
  },
  {
    slug: "poppy-field-t-shirt",
    name: "Poppy Field T-Shirt",
    price: 45,
    image: "/images/products/poppy-field-tee-front.jpg",
    backImage: "/images/products/poppy-field-tee-back.jpg",
    blurb:
      "A field of red poppies blooming under a golden moon, painted in watercolor drips on a soft stone-colored tee.",
    sizes: SIZES,
  },
  {
    slug: "in-bloom-t-shirt",
    name: "In Bloom T-Shirt",
    price: 45,
    image: "/images/products/bloom-tee-front.jpg",
    backImage: "/images/products/bloom-tee-back.jpg",
    blurb:
      "A boxy, vintage mineral-wash tee with a sun-crowned face in full bloom. Eyes closed, flowers in her hair, completely at peace.",
    sizes: SIZES,
  },
  {
    slug: "splatter-layered-long-sleeve",
    name: "Splatter Layered Long Sleeve",
    price: 45,
    image: "/images/products/splatter-layered-long-sleeve-front.jpg",
    backImage: "/images/products/splatter-layered-long-sleeve-back.jpg",
    blurb:
      "An abstract paint-splatter print on a washed cream body, layered over faded leopard sleeves. Boxy, cropped, and made to stand out.",
    sizes: SIZES,
  },
  {
    slug: "clear-mind-t-shirt",
    name: "Clear Mind T-Shirt",
    price: 45,
    image: "/images/products/ssbeigefront.jpg",
    blurb: "Heavyweight vintage-washed tee with exclusive Salty Skins artwork.",
    sizes: SIZES,
  },
  {
    slug: "do-my-nipples-offend-you-crop-tank",
    name: "Do My Nipples Offend You? Crop Tank",
    price: 30,
    image: "/images/products/dmnoy.jpg",
    blurb: "A clean, everyday crop tank with a little attitude.",
    sizes: SIZES,
  },
  {
    slug: "limoncello-coast-crop-tank",
    name: "Limoncello Coast Crop Tank",
    price: 30,
    image: "/images/products/amalfi-tank.jpg",
    blurb: "An illustrated Amalfi Coast landscape framed by lemon branches.",
    sizes: SIZES,
  },
  {
    slug: "lucky-charm-tank",
    name: "Lucky Charm Tank",
    price: 30,
    image: "/images/products/beetle.jpg",
    blurb: "A vibrant iridescent beetle graphic on a relaxed-fit tank.",
    sizes: SIZES,
  },
  {
    slug: "salty-lemons-tank",
    name: "Salty Lemons Tank",
    price: 30,
    image: "/images/products/lemons.jpg",
    sizes: SIZES,
  },
  {
    slug: "salty-skins-mineral-wash-t-shirt",
    name: "Salty Skins Mineral Wash T-Shirt",
    price: 45,
    image: "/images/products/mineral-wash.jpg",
    sizes: SIZES,
  },
  {
    slug: "salty-skins-retro-sweatshirt",
    name: "Salty Vintage Wave Rider Sweater",
    price: 70,
    image: "/images/products/wave-sweater.jpg",
    sizes: SIZES,
  },
  {
    slug: "the-storm-within-t-shirt",
    name: "The Storm Within T-Shirt",
    price: 45,
    image: "/images/products/ss-black.jpg",
    blurb: "Yoga beyond the mat — remaining centered while life moves around you.",
    sizes: SIZES,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
