import { useState } from "react";
import axios from "axios";

const ProductForm = () => {

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post("/api/products/create", formData);

      alert("Product added successfully");

      setFormData({
        title: "",
        price: "",
        image: "",
        description: "",
      });

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="bg-gray-900 p-8 rounded-2xl">

      <h2 className="text-3xl font-bold mb-6">
        Add Product
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <input
          type="text"
          name="title"
          placeholder="Product title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-gray-800 outline-none"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-gray-800 outline-none"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-gray-800 outline-none"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-gray-800 h-32 outline-none"
        />

        <button
          className="bg-blue-500 px-6 py-3 rounded-xl"
        >
          Add Product
        </button>

      </form>

    </div>
  );
};

export default ProductForm;