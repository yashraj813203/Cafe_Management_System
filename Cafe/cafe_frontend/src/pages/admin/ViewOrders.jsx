import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Dummy order data
    setOrders([
      {
        id: 1,
        userId: 101,
        totalAmount: 1599.99,
        status: "PENDING",
      },
      {
        id: 2,
        userId: 102,
        totalAmount: 2499.5,
        status: "FULFILLED",
      },
      {
        id: 3,
        userId: 103,
        totalAmount: 900.0,
        status: "CANCELLED",
      },
    ]);
  }, []);

  const handleViewOrder = (order) => {
    navigate(`/admin/view-order/${order.id}`, { state: order });
  };

  return (
    <div className="container mt-5">
      <h2
        className="text-center mb-4"
        style={{
          background: "linear-gradient(to right, #ff0f7b, #f89b29)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold",
        }}
      >
        All Orders
      </h2>
      {orders.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle text-center">
            <thead
              //  className="table-light"
              style={{
                background: "linear-gradient(to right, #ff0f7b, #f89b29)",
                color: "white"
              }}
            >
              <tr>
                <th>Sr. No</th>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Total Amount (₹)</th>
                <th>Status</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order.id}>
                  <td>{index + 1}</td>
                  <td>#{order.id}</td>
                  <td>{order.userId}</td>
                  <td>₹{order.totalAmount.toFixed(2)}</td>
                  <td>
                    <span
                      className={`badge ${
                        order.status === "FULFILLED"
                          ? "bg-success"
                          : order.status === "CANCELLED"
                          ? "bg-danger"
                          : "bg-warning"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleViewOrder(order)}
                      title="View Order Details"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-muted">No orders found.</p>
      )}
    </div>
  );
};

export default ViewOrders;
