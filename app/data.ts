type Product = {
  id: number;
  title: string;
  desc?: string;
  img?: string;
  price: number;
  options?: { title: string; additionalPrice: number }[];
};

type Products = Product[];

/* ---------------- FEATURED PRODUCTS ---------------- */

export const featuredProducts: Products = [
  {
    id: 1,
    title: "Barbecue Chicken Pizza",
    desc: "Smoky barbecue sauce with grilled chicken, onions, and melted mozzarella for a bold flavor kick.",
    img: "/temporary/pp1.png",
    price: 279,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 2,
    title: "Supreme Overload Pizza",
    desc: "A loaded classic with pepperoni, mushrooms, olives, green peppers, and red peppers.",
    img: "/temporary/pp2.png",
    price: 329,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 3,
    title: "Buffalo Chicken Pizza",
    desc: "Crispy chicken chunks tossed in spicy buffalo sauce over a cheesy base.",
    img: "/temporary/pp3.png",
    price: 319,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 4,
    title: "Margherita Classic Pizza",
    desc: "Fresh tomato sauce, mozzarella, and basil on a perfectly baked artisan crust.",
    img: "/temporary/pp4.png",
    price: 249,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 5,
    title: "Classic Pepperoni Pizza",
    desc: "Traditional pizza topped with spicy pepperoni and melted mozzarella cheese.",
    img: "/temporary/pp5.png",
    price: 269,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 6,
    title: "Mozzarella Basil Pizza",
    desc: "Simple artisan pizza with fresh mozzarella and whole basil leaves on a charred crust.",
    img: "/temporary/pp6.png",
    price: 259,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 7,
    title: "Chicken & Cheese Pizza",
    desc: "Juicy chicken pieces layered with a rich cheese blend on a soft golden crust.",
    img: "/temporary/pp7.png",
    price: 289,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 8,
    title: "Chicken Tikka Pizza",
    desc: "Spiced chicken tikka with onions and fresh cilantro on a flavorful cheesy base.",
    img: "/temporary/pp8.png",
    price: 299,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
  {
    id: 9,
    title: "Veggie Supreme Pizza",
    desc: "A colorful mix of fresh vegetables including peppers, mushrooms, olives, and onions.",
    img: "/temporary/pp9.png",
    price: 279,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 40 },
      { title: "Large", additionalPrice: 60 },
    ],
  },
];

/* ---------------- CATEGORY PIZZAS ---------------- */

export const pizzas: Products = [
  featuredProducts[0],
  featuredProducts[1],
  featuredProducts[2],
  featuredProducts[3],
  featuredProducts[4],
  featuredProducts[5],
  featuredProducts[6],
  featuredProducts[7],
  featuredProducts[8],
];

/* ---------------- SINGLE PRODUCT ---------------- */

export const singleProduct: Product = {
  id: 1,
  title: "Barbecue Chicken Pizza",
  desc: "Smoky barbecue sauce with grilled chicken, onions, and mozzarella cheese.",
  img: "/temporary/pp1.png",
  price: 279,
  options: [
    { title: "Small", additionalPrice: 0 },
    { title: "Medium", additionalPrice: 40 },
    { title: "Large", additionalPrice: 60 },
  ],
};

/* ---------------- MENU CATEGORIES ---------------- */

export const menu = [
  {
    id: 1,
    slug: "classic-pizzas",
    title: "Classic Favorites",
    desc: "Timeless pizzas everyone loves, perfected with authentic flavors.",
    img: "/temporary/m5.jpg",
    color: "white",
  },
  {
    id: 2,
    slug: "gourmet-pizzas",
    title: "Gourmet Collection",
    desc: "Premium pizzas crafted with rich ingredients and bold flavors.",
    img: "/temporary/m6.jpg",
    color: "black",
  },
  {
    id: 3,
    slug: "signature-pizzas",
    title: "Chef’s Signature",
    desc: "Exclusive creations you won’t find anywhere else.",
    img: "/temporary/chef1.jpg",
    color: "white",
  },
];