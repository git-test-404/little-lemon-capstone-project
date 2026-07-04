import React from "react";
import CardSpecials from "./CardSpecials";

const specialsData = [
  {
    image: "/images/greek_salad.jpg",
    title: "Greek salad",
    price: "$12.99",
    description:
      "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    image: "/images/bruschetta.jpg",
    title: "Bruschetta",
    price: "$9.99",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    image: "/images/lemon_dessert.jpg",
    title: "Lemon Dessert",
    price: "$5.00",
    description:
      "This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

function SpecialsList() {
  return specialsData.map((item) => (
    <CardSpecials
      key={item.title}
      image={item.image}
      title={item.title}
      price={item.price}
      description={item.description}
    />
  ));
}

function Specials() {
  return (
    <section className="specials">
      <div className="specials-content">
        <div className="specials-title">
          <h2>This week specials!</h2>
          <h3>
            <button className="btn p-btn">Online Menu</button>
          </h3>
        </div>
        <div className="specials-cards">
          <SpecialsList />
        </div>
      </div>
    </section>
  );
}

export default Specials;
