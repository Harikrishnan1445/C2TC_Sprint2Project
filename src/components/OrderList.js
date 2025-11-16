import React from "react";
import "./OrderList.css";

const OrderList = ({ orders, fetchOrders, setEditingOrder }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/orders/${id}`, {
        method: "DELETE",
      });
      fetchOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  return (
    <div className="order-list-container">
      <h2>Order Records</h2>

      {orders.length === 0 ? (
        <p className="no-order">No order records available.</p>
      ) : (
        <div className="order-grid">
          {orders.map((order) => (
            <div key={order.orderId} className="order-card">
              <div className="order-info">
                <h3>{order.customerName}</h3>
                <p><strong>Order ID:</strong> {order.orderId}</p>
                <p><strong>Product:</strong> {order.productName}</p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
                <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
                <p><strong>Order Date:</strong> {order.orderDate}</p>
                <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                <p><strong>Status:</strong> {order.status}</p>
              </div>

              <div className="order-buttons">
                <button className="edit-btn" onClick={() => setEditingOrder(order)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={() => handleDelete(order.orderId)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
