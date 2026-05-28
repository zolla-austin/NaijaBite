import React from "react";
import FoodCard from "./FoodCard";
import jollofImage from "../assets/jollof.png";
import amalaEgusiImage from "../assets/amala-egusi.png";
import suyaImage from "../assets/suya.png";
import friedRiceImage from "../assets/fried-rice.png";
import pepperSoupImage from "../assets/pepper-soup.png";
import pastaImage from "../assets/new-pasta.png";
import spaghettiImage from "../assets/new-spaghetti.png";
import nativeRiceImage from "../assets/native-rice.png";
import riceStewImage from "../assets/rice-stew.png";
import plantainEggImage from "../assets/plantain-egg.png";

const mealsData = [
  {
    id: 1,
    name: "Jollof Rice",
    description: "Smoky party-style jollof served with grilled chicken.",
    price: 3500,
    image: jollofImage,
  },
  {
    id: 2,
    name: "Amala & Egusi",
    description: "Soft amala with rich egusi soup and assorted meat.",
    price: 4200,
    image: amalaEgusiImage,
  },
  {
    id: 3,
    name: "Suya",
    description: "Spicy grilled beef skewers with onions and tomatoes.",
    price: 2800,
    image: suyaImage,
  },
  {
    id: 4,
    name: "Fried Rice",
    description: "Colorful fried rice loaded with veggies and prawns.",
    price: 3900,
    image: friedRiceImage,
  },
  {
    id: 5,
    name: "Pepper Soup",
    description: "Hot and spicy goat meat pepper soup with rich aroma.",
    price: 4500,
    image: pepperSoupImage,
  },
  {
    id: 6,
    name: "Creamy Pasta",
    description: "Creamy pasta served with grilled seasoned chicken breast.",
    price: 4800,
    image: pastaImage,
  },
  {
    id: 7,
    name: "Naija Spaghetti",
    description: "Stir-fried spaghetti with peppers and juicy chicken.",
    price: 3700,
    image: spaghettiImage,
  },
  {
    id: 8,
    name: "Native Rice",
    description: "Traditional rice plate with egg, sauce, and fried plantain.",
    price: 4300,
    image: nativeRiceImage,
  },
  {
    id: 9,
    name: "Rice & Stew",
    description: "Steamed white rice served with rich tomato beef stew.",
    price: 3000,
    image: riceStewImage,
  },
  {
    id: 10,
    name: "Plantain & Egg",
    description: "Golden fried plantain served with fluffy egg sauce.",
    price: 2500,
    image: plantainEggImage,
  },
];

const Meals = () => {
  return (
    <section id="menu" className="meals section">
      <div className="container">
        <h2>Popular Meals</h2>
        <p className="section-intro">
          Discover customer favorites prepared with authentic Nigerian flavor.
        </p>

        <div className="meals-grid">
          {mealsData.map((meal) => (
            <FoodCard key={meal.id} meal={meal} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Meals;
