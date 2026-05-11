import React, { useState } from "react";

function NewPlantForm({ onAddPlant }) {
  // Local state to manage form input values
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
  });

  // Update form data state as the user types
  function handleChange(event) {
    const { name, value } = event.target;
    // Keep price as a string to match test expectation if necessary,
    // but the test expects the exact object used in fireEvent.change.
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  // Handle form submission: POST request to the backend and update parent state
  function handleSubmit(event) {
    event.preventDefault();
    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((r) => r.json())
      .then((newPlant) => {
        onAddPlant(newPlant);
        // Clear the form after submission
        setFormData({
          name: "",
          image: "",
          price: "",
        });
      });
  }

  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Plant name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          step="0.01"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
