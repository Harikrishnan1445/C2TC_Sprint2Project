import React, { useState, useEffect } from "react";
import "./OrderForm.css";

const OrderForm = ({ fetchOrders, editingOrder, setEditingOrder }) => {
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [status, setStatus] = useState("");

  // Populate form when editing
  useEffect(() => {
    if (editingOrder) {
      setOrderId(editingOrder.orderId);
      setCustomerName(editingOrder.customerName);
      setProductName(editingOrder.productName);
      setQuantity(editingOrder.quantity);
      setTotalAmount(editingOrder.totalAmount);
      setOrderDate(editingOrder.orderDate);
      setPaymentMethod(editingOrder.paymentMethod);
      setStatus(editingOrder.status);
    } else {
      setOrderId("");
      setCustomerName("");
      setProductName("");
      setQuantity("");
      setTotalAmount("");
      setOrderDate("");
      setPaymentMethod("");
      setStatus("");
    }
  }, [editingOrder]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      customerName,
      productName,
      quantity: parseInt(quantity),
      totalAmount: parseFloat(totalAmount),
      orderDate,
      paymentMethod,
      status,
    };

    try {
      if (editingOrder) {
        await fetch(`http://localhost:8080/orders/${orderId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, ...order }),
        });
      } else {
        await fetch("http://localhost:8080/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(order),
        });
      }

      fetchOrders();
      setEditingOrder(null);
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  return (
    <div className="order-form-container">
      <h2>{editingOrder ? "Edit Order" : "Add Order"}</h2>
      <form onSubmit={handleSubmit}>
        {editingOrder && (
          <input
            type="number"
            placeholder="Order ID"
            value={orderId}
            disabled
          />
        )}

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.01"
          placeholder="Total Amount"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          required
        />

        <input
          type="date"
          placeholder="Order Date"
          value={orderDate}
          onChange={(e) => setOrderDate(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Payment Method"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        />

        <button type="submit">
          {editingOrder ? "Update Order" : "Add Order"}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
