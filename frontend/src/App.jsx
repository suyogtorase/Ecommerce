import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

const App = () => {

  const [view, setView] = useState("products");

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      <Navbar setView={setView} />

      <div className="max-w-7xl mx-auto p-6">

        {view === "products" && <ProductList />}

        {view === "add" && <ProductForm />}

        {view === "cart" && <Cart />}

        {view === "orders" && <Orders />}

      </div>

    </div>
  );
};

export default App;