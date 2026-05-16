import { useEffect, useState } from "react";
import axios from "axios";

const Cart = () => {

  const [cart, setCart] = useState([]);

  const fetchCart = async () => {

    try {

      const res = await axios.get("/api/cart");

      setCart(res.data.cartItems);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchCart();

  }, []);

  const removeItem = async (id) => {

    try {

      await axios.delete(`/api/cart/delete/${id}`);

      fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  const buyNow = async () => {

    try {

      await axios.post("/api/orders/create");

      alert("Order placed successfully");

      fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  const total = cart.reduce((acc, item) => {

    return acc + item.productId.price * item.quantity;

  }, 0);

  return (
    <div>

      <h2 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h2>

      <div className="space-y-5">

        {cart.map((item) => (

          <div
            key={item._id}
            className="bg-gray-900 p-5 rounded-2xl flex justify-between items-center"
          >

            <div className="flex gap-5 items-center">

              <img
                src={item.productId.image}
                alt=""
                className="w-24 h-24 rounded-xl object-cover"
              />

              <div>

                <h3 className="text-2xl font-bold">
                  {item.productId.title}
                </h3>

                <p className="text-green-400">
                  ₹ {item.productId.price}
                </p>

                <p>
                  Quantity: {item.quantity}
                </p>

              </div>

            </div>

            <button
              onClick={() => removeItem(item._id)}
              className="bg-red-500 px-5 py-3 rounded-xl"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <div className="mt-10 bg-gray-900 p-6 rounded-2xl">

        <h2 className="text-3xl font-bold">
          Total: ₹ {total}
        </h2>

        <button
          onClick={buyNow}
          className="mt-5 bg-green-500 px-6 py-3 rounded-xl text-black font-bold"
        >
          Buy Now
        </button>

      </div>

    </div>
  );
};

export default Cart;