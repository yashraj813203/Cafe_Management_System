import React from "react";
import { Button, Table } from "react-bootstrap";

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
        <Table striped bordered hover responsive className="shadow">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Item</th>
              <th>Description</th>
              <th>Price (₹)</th>
              <th>Quantity</th>
              <th>Total (₹)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1}</td>

                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "80px", height: "60px", objectFit: "cover" }}
                  />
                </td>

                <td style={{ maxWidth: "150px", overflowY: "auto" }}>
                  <div style={{ maxHeight: "60px", overflowY: "auto" }}>
                    {item.name}
                  </div>
                </td>

                <td style={{ maxWidth: "250px", overflowY: "auto" }}>
                  <div style={{ maxHeight: "60px", overflowY: "auto" }}>
                    {item.description}
                  </div>
                </td>

                <td>{item.price}</td>

                <td>
                  <div className="d-flex align-items-center justify-content-center">
                    <Button
                      variant="danger"
                      size="sm"
                      className="fw-bold"
                      onClick={() =>
                        item.quantity === 1
                          ? removeFromCart(item.id)
                          : updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </Button>
                    <span className="mx-2">{item.quantity}</span>
                    <Button
                      variant="success"
                      size="sm"
                      className="fw-bold"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                </td>

                <td>{item.price * item.quantity}</td>

                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ❌
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default Cart;
