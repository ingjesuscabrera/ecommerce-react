export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  type: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  colors: string[];
  sizes: string[];
  imageSrc: string;
  imageAlt: string;
  description: string;
};

export type Category = {
  label: string;
  slug: string;
  filter: string;
  description: string;
  imageClass: string;
  imageSrc: string;
};

export const brandNames = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

export const navItems = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/" },
  { label: "Cart", href: "/cart" },
];

export const categories: Category[] = [
  {
    label: "T-shirts",
    slug: "t-shirts",
    filter: "T-shirt",
    description: "Everyday wear with a modern silhouette.",
    imageClass: "bg-gradient-to-br from-slate-100 via-white to-slate-200",
    imageSrc: "/images/product-1.png",
  },
  {
    label: "Shorts",
    slug: "shorts",
    filter: "Shorts",
    description: "Relaxed pieces made for warm weather.",
    imageClass: "bg-gradient-to-br from-cyan-100 via-white to-slate-200",
    imageSrc: "/images/product-7.png",
  },
  {
    label: "Shirts",
    slug: "shirts",
    filter: "Shirt",
    description: "Tailored tops for work or weekend.",
    imageClass: "bg-gradient-to-br from-rose-100 via-white to-slate-200",
    imageSrc: "/images/product-5.png",
  },
  {
    label: "Jeans",
    slug: "jeans",
    filter: "Jeans",
    description: "Denim staples with a clean finish.",
    imageClass: "bg-gradient-to-br from-sky-100 via-white to-slate-200",
    imageSrc: "/images/product-4.png",
  },
];

export const categoryCards = categories;

export const products: Product[] = [
  {
    id: "1",
    slug: "gradient-graphic-t-shirt",
    name: "Gradient Graphic T-shirt",
    category: "Casual",
    type: "T-shirt",
    price: 145,
    oldPrice: 242,
    rating: 3.5,
    reviews: 5,
    badge: "Sale",
    colors: ["White", "Black", "Blue"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-1.png",
    imageAlt: "Gradient graphic t-shirt front view",
    description:
      "A statement tee with colorful watercolor details that pairs perfectly with denim and relaxed layers.",
  },
  {
    id: "2",
    slug: "polo-with-tipping-details",
    name: "Polo with Tipping Details",
    category: "Casual",
    type: "Polo Shirt",
    price: 180,
    oldPrice: 242,
    rating: 4.5,
    reviews: 95,
    colors: ["Olive", "Navy", "Charcoal"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-2.png",
    imageAlt: "Polo shirt with tipping details",
    description:
      "A refined everyday polo with subtle tipping and a smooth knit finish for elevated casual wear.",
  },
  {
    id: "3",
    slug: "black-striped-t-shirt",
    name: "Black Striped T-shirt",
    category: "Casual",
    type: "T-shirt",
    price: 120,
    oldPrice: 150,
    rating: 5.0,
    reviews: 120,
    badge: "-30%",
    colors: ["Black", "White"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-3.png",
    imageAlt: "Black striped t-shirt",
    description:
      "A modern striping detail on a clean black tee designed to keep your outfit bold and minimal.",
  },
  {
    id: "4",
    slug: "skinny-fit-jeans",
    name: "Skinny Fit Jeans",
    category: "Casual",
    type: "Jeans",
    price: 240,
    oldPrice: 260,
    rating: 3.5,
    reviews: 45,
    colors: ["Blue"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-4.png",
    imageAlt: "Skinny fit jeans",
    description:
      "A close-fitting jean with a modern wash and sharp finish for everyday street style.",
  },
  {
    id: "5",
    slug: "checkered-shirt",
    name: "Checkered Shirt",
    category: "Casual",
    type: "Shirt",
    price: 180,
    rating: 4.5,
    reviews: 68,
    colors: ["Red", "Blue"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-5.png",
    imageAlt: "Checkered shirt",
    description:
      "A classic check shirt with soft construction and an easy, tailored fit.",
  },
  {
    id: "6",
    slug: "sleeve-striped-t-shirt",
    name: "Sleeve Striped T-shirt",
    category: "Casual",
    type: "T-shirt",
    price: 130,
    oldPrice: 160,
    rating: 4.5,
    reviews: 58,
    badge: "-20%",
    colors: ["Orange", "Black"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-6.png",
    imageAlt: "Sleeve striped t-shirt",
    description:
      "A soft cotton tee with bold sleeve contrast and minimalist styling.",
  },
  {
    id: "7",
    slug: "loose-fit-bermuda-shorts",
    name: "Loose Fit Bermuda Shorts",
    category: "Casual",
    type: "Shorts",
    price: 80,
    rating: 3.0,
    reviews: 32,
    colors: ["Denim"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-7.png",
    imageAlt: "Loose fit bermuda shorts",
    description:
      "A relaxed summer short with clean lines and a lightweight feel.",
  },
  {
    id: "8",
    slug: "vertical-striped-shirt",
    name: "Vertical Striped Shirt",
    category: "Casual",
    type: "Shirt",
    price: 212,
    oldPrice: 232,
    rating: 5.0,
    reviews: 84,
    colors: ["Green"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    imageSrc: "/images/product-8.png",
    imageAlt: "Vertical striped shirt",
    description:
      "A bold striped shirt for structure, polish, and easy layering.",
  },
];

export const newArrivals = products.slice(0, 4);
export const topSelling = products.slice(4, 8);
export const categoryFilters = categories.map((category) => ({ label: category.label, value: category.filter }));

export const filterColors = [
  { label: "Green", value: "green" },
  { label: "Red", value: "red" },
  { label: "Yellow", value: "yellow" },
  { label: "Blue", value: "blue" },
  { label: "Purple", value: "purple" },
  { label: "White", value: "white" },
  { label: "Black", value: "black" },
];

export const sizes = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large"];
export const dressStyles = ["Casual", "Formal", "Party", "Gym"];

export const reviews = [
  {
    id: "r1",
    name: "Samantha D.",
    rating: 5,
    comment:
      "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable.",
    date: "August 14, 2023",
  },
  {
    id: "r2",
    name: "Alex M.",
    rating: 5,
    comment:
      "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch.",
    date: "August 15, 2023",
  },
  {
    id: "r3",
    name: "Ethan R.",
    rating: 5,
    comment:
      "This t-shirt is a must-have for anyone who appreciates good design. It’s comfortable and stylish.",
    date: "August 16, 2023",
  },
  {
    id: "r4",
    name: "Olivia P.",
    rating: 5,
    comment:
      "I value simplicity and functionality. This t-shirt is easy to wear and feels great.",
    date: "August 17, 2023",
  },
  {
    id: "r5",
    name: "Ava H.",
    rating: 5,
    comment:
      "The details and layout of the design make this shirt a conversation starter.",
    date: "August 19, 2023",
  },
];

export const cartItems = [
  {
    id: "c1",
    slug: "gradient-graphic-t-shirt",
    name: "Gradient Graphic T-shirt",
    size: "Large",
    color: "White",
    price: 145,
    quantity: 1,
    imageSrc: "/images/product-1.png",
  },
  {
    id: "c2",
    slug: "checkered-shirt",
    name: "Checkered Shirt",
    size: "Medium",
    color: "Red",
    price: 180,
    quantity: 1,
    imageSrc: "/images/product-5.png",
  },
  {
    id: "c3",
    slug: "skinny-fit-jeans",
    name: "Skinny Fit Jeans",
    size: "Large",
    color: "Blue",
    price: 240,
    quantity: 1,
    imageSrc: "/images/product-4.png",
  },
];

export const productColors = [
  { label: "Khaki", value: "khaki" },
  { label: "Green", value: "green" },
  { label: "Navy", value: "navy" },
];
