import { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {

    try {

      const res = await axios.get("/api/products");

      setProducts(res.data.products);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchProducts();

  }, []);

  const addToCart = async (id) => {

    try {

      await axios.post("/api/cart/add", {
        productId: id,
      });

      alert("Added to cart");

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">

      {products.map((product) => (

        <div
          key={product._id}
          className="bg-gray-900 rounded-2xl overflow-hidden"
        >

          <img
            src={product.image}
            alt=""
            className="h-60 w-full object-cover"
          />

          <div className="p-5">

            <h2 className="text-2xl font-bold">
              {product.title}
            </h2>

            <p className="text-green-400 text-xl mt-2">
              ₹ {product.price}
            </p>

            <p className="text-gray-400 mt-3">
              {product.description}
            </p>

            <button
              onClick={() => addToCart(product._id)}
              className="mt-5 bg-yellow-500 text-black px-5 py-3 rounded-xl font-bold"
            >
              Add To Cart
            </button>

          </div>

        </div>
      ))}

    </div>
  );
};

export default ProductList;