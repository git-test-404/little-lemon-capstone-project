import React from "react";
import { Link } from "react-router-dom";

function CardSpecials({ image, title, price, description }) {
  return (
    <article className="special-card">
      <img src={image} alt={title} className="special-card-image" />
      <div className="special-card-body">
        <div className="special-card-header">
          <h3>{title}</h3>
          <span>{price}</span>
        </div>
        <p>{description}</p>
        <Link to="/delivery">
          <h3>
            Order a delivery
            <img alt="" src="/icons/delivery.svg" />
          </h3>
        </Link>
      </div>
    </article>
  );
}

export default CardSpecials;
