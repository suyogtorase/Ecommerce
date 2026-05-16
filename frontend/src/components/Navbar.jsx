import {
  ShoppingCart,
  Plus,
  Store,
  Package
} from "lucide-react";

const Navbar = ({ setView }) => {

  return (
    <div className="bg-gray-900 border-b border-gray-800 p-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <h1 className="text-3xl font-bold text-blue-400">
          E-Commerce
        </h1>

        <div className="flex gap-4 flex-wrap">

          <button
            onClick={() => setView("products")}
            className="bg-blue-500 px-5 py-2 rounded-xl flex items-center gap-2"
          >
            <Store size={20} />
            Products
          </button>

          <button
            onClick={() => setView("add")}
            className="bg-green-500 px-5 py-2 rounded-xl flex items-center gap-2"
          >
            <Plus size={20} />
            Add Product
          </button>

          <button
            onClick={() => setView("cart")}
            className="bg-yellow-500 text-black px-5 py-2 rounded-xl flex items-center gap-2"
          >
            <ShoppingCart size={20} />
            Cart
          </button>

          <button
            onClick={() => setView("orders")}
            className="bg-purple-500 px-5 py-2 rounded-xl flex items-center gap-2"
          >
            <Package size={20} />
            Orders
          </button>

        </div>

      </div>

    </div>
  );
};

export default Navbar;