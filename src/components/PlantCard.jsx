import React, { useState } from "react";

function PlantCard({ plant }) {
  // Local state to track whether the individual plant is in stock
  const [isInStock, setIsInStock] = useState(true);

  // Toggle the in-stock status when the button is clicked
  function handleToggleStock() {
    setIsInStock((isInStock) => !isInStock);
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      {isInStock ? (
        <button className="primary" onClick={handleToggleStock}>
          In Stock
        </button>
      ) : (
        <button onClick={handleToggleStock}>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;
