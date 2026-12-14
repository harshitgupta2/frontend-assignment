export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    image: "/images/running-shoes.jpg",
    description: "Comfortable shoes for daily runs and walks.",
  },
  {
    id: 2,
    title: "Wireless Headphones",
    price: 129,
    category: "Electronics",
    image: "/images/headphones.jpg",
    description: "Wireless headphones with a soft fit and clear sound.",
  },
  {
    id: 3,
    title: "Backpack",
    price: 129,
    category: "Clothing",
    image: "/images/backpack.jpg",
    description: "A simple backpack for school or travel.",
  },
  {
    id: 4,
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    image: "/images/smartwatch.jpg",
    description: "A smartwatch that shows the time and your activity.",
  },
  {
    id: 5,
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    image: "/images/sunglasses.jpg",
    description: "Lightweight sunglasses for sunny days.",
  },
  {
    id: 6,
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "/images/camera.jpg",
    description: "A compact camera for everyday photos.",
  },
  {
    id: 7,
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    image: "/images/tshirt.jpg",
    description: "A soft cotton t-shirt for everyday wear.",
  },
  {
    id: 8,
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "/images/smartphone.jpg",
    description: "A smartphone with a bright screen and a long battery life.",
  },
];
