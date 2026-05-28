import React from "react";

const FoodCard = ({ meal }) => {
  return (
    <article className="meal-card">
      <img src={meal.image} alt={meal.name} className="meal-image" />
      <div className="meal-content">
        <h3>{meal.name}</h3>
        <p>{meal.description}</p>
        <div className="meal-footer">
          <span className="meal-price">N{meal.price.toLocaleString()}</span>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
