export interface HonestDish {
  id: string;
  restaurant: string;
  dish: string;
  image: string;
  otherAppPrice: number;
  bocardoPrice: number;
  tag: string;
}

export const DELIVERY_CITY = "Haldwani";

export const HONEST_PRICE_DISHES: HonestDish[] = [
  {
    id: "biryani",
    restaurant: "ROYAL SPICE",
    dish: "Hyderabadi Dum Biryani",
    image: "/restaurants/royal-spice.jpg",
    otherAppPrice: 369,
    bocardoPrice: 280,
    tag: "Menu Price",
  },
  {
    id: "burger",
    restaurant: "BURGER CRAFT",
    dish: "Truffle Smash Burger",
    image: "/restaurants/burger-craft.jpg",
    otherAppPrice: 325,
    bocardoPrice: 249,
    tag: "Zero Surge",
  },
  {
    id: "ramen",
    restaurant: "RAMEN HOUSE",
    dish: "Spicy Miso Ramen",
    image: "/restaurants/ramen-house.jpg",
    otherAppPrice: 410,
    bocardoPrice: 320,
    tag: "No Extra Fees",
  },
  {
    id: "sushi",
    restaurant: "TOKYO SUSHI",
    dish: "Chef's Nigiri Platter",
    image: "/restaurants/tokyo-sushi.jpg",
    otherAppPrice: 549,
    bocardoPrice: 430,
    tag: "Menu Price",
  },
  {
    id: "bakery",
    restaurant: "LE PATISSERIE",
    dish: "Artisan Sourdough Loaf",
    image: "/restaurants/le-patisserie.jpg",
    otherAppPrice: 270,
    bocardoPrice: 195,
    tag: "Zero Markup",
  },
  {
    id: "salad",
    restaurant: "GREEN BOTANICS",
    dish: "Avocado Harvest Bowl",
    image: "/restaurants/green-botanics.jpg",
    otherAppPrice: 340,
    bocardoPrice: 260,
    tag: "Menu Price",
  },
  {
    id: "grill",
    restaurant: "EL CAMINO",
    dish: "Chargrilled Pepper Plate",
    image: "/restaurants/el-camino.jpg",
    otherAppPrice: 465,
    bocardoPrice: 370,
    tag: "No Processing Fee",
  },
];
