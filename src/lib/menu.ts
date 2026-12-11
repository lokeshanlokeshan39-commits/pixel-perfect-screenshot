import { images } from "./images";

export const CATEGORIES = [
  "Hot Coffee",
  "Cold Coffee",
  "Tea",
  "Burgers",
  "Sandwiches",
  "Pizza",
  "Desserts",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tag?: string;
}

export const MENU: MenuItem[] = [
  { id: "cappuccino", name: "Cappuccino", description: "Double espresso crowned with velvety steamed milk and a cloud of foam.", price: 120, category: "Hot Coffee", image: images.cappuccino, tag: "Bestseller" },
  { id: "latte", name: "Latte", description: "Smooth espresso folded into silky milk with a delicate layer of microfoam.", price: 140, category: "Hot Coffee", image: images.latte },
  { id: "espresso", name: "Espresso", description: "A rich, syrupy double shot pulled from our house-roasted single origin beans.", price: 90, category: "Hot Coffee", image: images.espresso },
  { id: "cold-coffee", name: "Cold Coffee", description: "Chilled espresso blended with milk and ice, finished with fresh cream.", price: 150, category: "Cold Coffee", image: images.coldcoffee, tag: "Bestseller" },
  { id: "chocolate-milkshake", name: "Chocolate Milkshake", description: "Thick Belgian chocolate shake topped with whipped cream and fudge.", price: 160, category: "Cold Coffee", image: images.milkshake },
  { id: "iced-americano", name: "Iced Americano", description: "Bold espresso poured over ice and cold water for a crisp, clean finish.", price: 130, category: "Cold Coffee", image: images.icedamericano },
  { id: "masala-chai", name: "Masala Chai", description: "Assam tea simmered with ginger, cardamom, cinnamon and whole milk.", price: 80, category: "Tea", image: images.chai },
  { id: "green-tea", name: "Jasmine Green Tea", description: "Delicate whole-leaf green tea scented with jasmine blossoms.", price: 100, category: "Tea", image: images.greentea },
  { id: "veg-burger", name: "Veg Burger", description: "Crispy vegetable patty, cheddar, lettuce, tomato and house sauce on a brioche bun.", price: 130, category: "Burgers", image: images.vegburger },
  { id: "chicken-burger", name: "Crispy Chicken Burger", description: "Buttermilk fried chicken, slaw and spicy mayo, served with fries.", price: 180, category: "Burgers", image: images.chickenburger, tag: "Chef's pick" },
  { id: "club-sandwich", name: "Club Sandwich", description: "Triple-decker with grilled vegetables, cheese, egg and pesto mayo.", price: 150, category: "Sandwiches", image: images.sandwich },
  { id: "paneer-sandwich", name: "Paneer Tikka Sandwich", description: "Tandoori-spiced paneer, onions and mint chutney, grilled until golden.", price: 140, category: "Sandwiches", image: images.paneersandwich },
  { id: "cheese-pizza", name: "Cheese Pizza", description: "Hand-stretched base, San Marzano tomato, mozzarella and fresh basil.", price: 220, category: "Pizza", image: images.pizza, tag: "Bestseller" },
  { id: "farmhouse-pizza", name: "Farmhouse Pizza", description: "Bell peppers, mushrooms, olives and onions over a three-cheese blend.", price: 260, category: "Pizza", image: images.farmhouse },
  { id: "chocolate-brownie", name: "Chocolate Brownie", description: "Warm, fudgy dark chocolate brownie with a scoop of vanilla ice cream.", price: 110, category: "Desserts", image: images.brownie },
  { id: "blueberry-cheesecake", name: "Blueberry Cheesecake", description: "Creamy baked cheesecake on a buttery biscuit base with blueberry compote.", price: 170, category: "Desserts", image: images.cheesecake },
];

export const FEATURED_IDS = ["cappuccino", "cold-coffee", "cheese-pizza", "chocolate-brownie"];

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
