import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const ProductPage = () => {
  //   initial  usestate
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image:"",
  });

  const navigate = useNavigate();

  // input field change hone pr
  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // form submit hone pr
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("name:", form.name);
    console.log("price:", form.price);
    console.log("category:", form.category);
    console.log("description:", form.description);
    console.log("image:",form.image);

    // form empty ho jyega submit hone ke baad
    setForm({
      name: "",
      price: "",
      category: "",
      description: "",
      image:"",
    });

    try {
      const response = await fetch("http://localhost:8080/api/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        navigate("/dashboard/admin");
      }
    } catch (error) {
      console.log("productpage:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg p-8 rounded-xl my-17">
      <h2 className="text-xl font-bold mb-4 text-center">Add Product</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
         
         {/* product name */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleInputChange}
          className="w-full border p-2 rounded"
          required
        />
            {/* product price */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleInputChange}
          className="w-full border p-2 rounded"
          required
        />
          {/* product description */}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleInputChange}
          className="w-full border p-2 rounded"
          required
        ></textarea>
         
         {/* product category */}
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleInputChange}
          className="w-full border p-2 rounded"
          required
        />
            
            {/* product image */}
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleInputChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>
    </div>
  )
};

export default ProductPage;
