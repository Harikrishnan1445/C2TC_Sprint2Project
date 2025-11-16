import React, { useEffect, useState } from "react";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";
import "./App.css";

function App() {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/orders");
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="App">
      <OrderForm
        fetchOrders={fetchOrders}
        editingOrder={editingOrder}
        setEditingOrder={setEditingOrder}
      />

      <OrderList
        orders={orders}
        fetchOrders={fetchOrders}
        setEditingOrder={setEditingOrder}
      />
    </div>
  );
}

export default App;
