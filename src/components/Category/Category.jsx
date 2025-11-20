import React from "react";
import Heading from "./Heading/Heading";
import FruitsCat from "../../assets/fruits-and-veggies.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
import { Link } from "react-router-dom";
import Button from "../Button/Button";

const Category = () => {
  const rendercards = category.map((card) => {
    return (
      //Card
      <div className="flex-1 basis-[300px] " key={card.id}>
        {/* Card img */}
        <div className=" w-full min-h-[30vh] relative -mb-10">
          <img src={card.img} className="absolute bottom-0" />
        </div>

        {/* Card content */}

        <div className="bg-zinc-100 pt-17 p-8 rounded-xl">
          <h3 className="text-zinc-800 text-3xl font-bold">{card.title}</h3>
          <p className="text-zinc-600 mt-3 mb-9">{card.description}</p>
          <Link
            to={card.path}
            className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-500 transition-all duration-300"
          >
            See All
          </Link>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="py-20 max-w-[1400px] md:mx-auto px-10  ">
        <Heading highlight="Shop" heading="by category" />

        {/* Category Card */}

        <div className="flex  flex-wrap gap-10 md:mt-15 ">{rendercards}</div>
      </div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "fruits & veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    img: FruitsCat,
    path: "/fruits",
  },

  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    img: DairyCat,
    path: "/dairy",
  },

  {
    id: 3,
    title: "Meat & SeaFood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    img: SeaFoodCat,
    path: "/seafood",
  },
];
