const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const restaurant = {
  id: 1,
  name: "The Urban Kitchen",
  description: "A modern Indian kitchen serving classic favourites with a contemporary twist.",
  currency: "INR",
};

const menu = [
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Cottage cheese cubes marinated in spiced yoghurt and grilled in a tandoor.",
    category: "Starters",
    price: 280,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Chicken 65",
    description: "Crispy deep-fried chicken tossed with curry leaves and red chillies.",
    category: "Starters",
    price: 320,
    isVegetarian: false,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Hara Bhara Kebab",
    description: "Pan-fried patties of spinach, green peas and potato.",
    category: "Starters",
    price: 240,
    isVegetarian: true,
    isAvailable: false,
  },
  {
    id: 4,
    name: "Butter Chicken",
    description: "Tandoori chicken simmered in a rich tomato and butter gravy.",
    category: "Main course",
    price: 420,
    isVegetarian: false,
    isAvailable: true,
  },
  {
    id: 5,
    name: "Dal Makhani",
    description: "Black lentils slow-cooked overnight with butter and cream.",
    category: "Main course",
    price: 300,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 6,
    name: "Mutton Rogan Josh",
    description: "Kashmiri-style tender mutton curry with aromatic spices.",
    category: "Main course",
    price: 520,
    isVegetarian: false,
    isAvailable: false,
  },
  {
    id: 7,
    name: "Gulab Jamun",
    description: "Soft milk dumplings soaked in warm cardamom sugar syrup.",
    category: "Desserts",
    price: 150,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 8,
    name: "Rasmalai",
    description: "Cottage cheese discs in chilled saffron-flavoured milk.",
    category: "Desserts",
    price: 180,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 9,
    name: "Caramel Custard",
    description: "Baked egg custard topped with a layer of soft caramel.",
    category: "Desserts",
    price: 170,
    isVegetarian: false,
    isAvailable: false,
  },
  {
    id: 10,
    name: "Masala Chai",
    description: "Indian tea brewed with milk, ginger and cardamom.",
    category: "Beverages",
    price: 80,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 11,
    name: "Mango Lassi",
    description: "Chilled yoghurt drink blended with ripe Alphonso mango.",
    category: "Beverages",
    price: 140,
    isVegetarian: true,
    isAvailable: true,
  },
  {
    id: 12,
    name: "Fresh Lime Soda",
    description: "Fresh lime juice with soda, served sweet or salted.",
    category: "Beverages",
    price: 110,
    isVegetarian: true,
    isAvailable: false,
  },
];

app.get("/menu", (req, res) => {
  res.json({
    restaurant,
    totalItems: menu.length,
    menu,
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
