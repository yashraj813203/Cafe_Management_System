import React, { useState, useEffect } from "react";

const AddMenu = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    available: "true", // Default
  });

  const [menuItem, setMenuItem] = useState([]);

  // Placeholder: In real use, fetch from backend
  useEffect(() => {
    setMenuItem([
      {
        name: "Margherita Pizza",
        description:
          "Classic pizza topped with fresh tomatoes, mozzarella cheese, and basil.",
        price: "299",
        available: "true",
      },
      {
        name: "Veggie Burger",
        description:
          "Grilled patty with lettuce, tomato, cheese, and house-made sauce.",
        price: "199",
        available: "false",
      },
      {
        name: "Pasta Alfredo",
        description:
          "Creamy Alfredo sauce over penne pasta with mushrooms and broccoli.",
        price: "249",
        available: "true",
      },
    ]);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Menu Added:", formData);
    alert("Item Added successfully!");
    setFormData({ name: "", description: "", price: "", available: "true", });

    /*
    fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => console.log("Saved:", data))
    .catch(err => console.error(err));
    */
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "900px" }}>
      <h2
        className="text-center mb-4"
        style={{
          background: "linear-gradient(to right, #ff0f7b, #f89b29)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold",
        }}
      >
        Add Menu
      </h2>
      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded bg-light shadow-sm"
      >
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              required
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              name="description"
              value={formData.description}
              required
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Price</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={formData.price}
              required
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label d-block">Available</label>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="available"
                id="availableYes"
                checked={formData.available === true}
                onChange={() => setFormData({ ...formData, available: true })}
              />
              <label className="form-check-label" htmlFor="availableYes">
                Yes
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="available"
                id="availableNo"
                checked={formData.available === false}
                onChange={() => setFormData({ ...formData, available: false })}
              />
              <label className="form-check-label" htmlFor="availableNo">
                No
              </label>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Upload Food Image</label>
            <input
              type="file"
              className="form-control"
              name="image"
              value={formData.ItemImage}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button type="submit" className="btn btn-primary px-5">
            Add Item
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMenu;
