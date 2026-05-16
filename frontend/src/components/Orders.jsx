import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {

    try {

      const res = await axios.get("/api/orders");

      setOrders(res.data.orders);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchOrders();

  }, []);

  return (
    <div>

      <h2 className="text-4xl font-bold mb-8">
        Orders
      </h2>

      <div className="space-y-8">

        {orders.map((order) => (

          <div
            key={order._id}
            className="bg-gray-900 p-6 rounded-2xl"
          >

            <div className="flex justify-between items-center mb-5">

              <h3 className="text-2xl font-bold">
                Order
              </h3>

              <p className="text-green-400 text-xl font-bold">
                ₹ {order.totalAmount}
              </p>

            </div>

            <div className="space-y-5">

              {order.items.map((item) => (

                <div
                  key={item._id}
                  className="flex items-center gap-5 border-b border-gray-800 pb-4"
                >

                  <img
                    src={item.productId.image}
                    alt=""
                    className="w-24 h-24 object-cover rounded-xl"
                  />

                  <div>

                    <h4 className="text-xl font-bold">
                      {item.productId.title}
                    </h4>

                    <p className="text-green-400">
                      ₹ {item.productId.price}
                    </p>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>

                </div>
              ))}

            </div>

            <p className="mt-5 text-gray-400">
              {new Date(order.createdAt).toLocaleString()}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Orders;