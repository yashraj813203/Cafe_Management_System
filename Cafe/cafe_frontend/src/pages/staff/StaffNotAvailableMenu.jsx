import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const StaffNotAvailableMenu = () => {
  const [menus, setMenus] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Dummy order data
    setMenus([
      {
        "id": 1,
        "name": "Margherita Pizza",
        "description": "Classic cheese pizza with tomato sauce",
        "price": 249.00,
        "available": true,
        "image": null
      },
      {
        "id": 2,
        "name": "Veggie Burger",
        "description": "Grilled veggie patty with lettuce and tomato",
        "price": 189.50,
        "available": false,
        "image": null
      },
      {
        "id": 3,
        "name": "Cold Coffee",
        "description": "Chilled coffee with milk and ice cream",
        "price": 129.00,
        "available": true,
        "image": null
      },
      {
        "id": 4,
        "name": "Pasta Alfredo",
        "description": "Creamy white sauce pasta with veggies",
        "price": 199.00,
        "available": false,
        "image": null
      },
    ]);
  }, []);

  const handleUpdate = (menu) => {
    const updatedMenus = menus.map((item) =>
      item.id === menu.id ? { ...item, available: true } : item
    );
    setMenus(updatedMenus);
  };

  // const handleDelete = (menuid) => {
  //   alert(`Menu id ${menuid} deleted (mock).`);
  // };

  // const handleViewOrder = (menu) => {
  //   navigate(`/admin/view-menu/${menu.id}`, { state: menu });
  // };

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
       Out of Stock Menu Items
      </h2>
      {menus.length > 0 ? (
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
                <th>Image</th>
                <th>Id</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price (₹)</th>
                {/* <th>Status</th> */}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {menus.filter((menu) => menu.available === false).map((menu, id) => (
                <tr key={menu.id}>
                  <td>{menu.image}</td>
                  <td>{menu.id}</td>
                  <td>{menu.name}</td>
                  <td>{menu.description}</td>
                  <td>{menu.price.toFixed(2)}</td>
                  {/* <td>
                    <span
                      className={`badge ${
                        menu.available === true
                          ? "bg-success"
                          : menu.available === false
                          ? "bg-danger"
                          : "bg-warning"
                      }`}
                    >
                       {menu.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                   */}
                  <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleUpdate(menu)}
                    title="In stock menu"
                  >
                    In Stock
                  </button>
                  {/* <button
                    className="btn btn-sm btn-danger me-2"
                    onClick={() => handleDelete(menu.id)}
                    title="Delete menu"
                  >
                    Delete
                  </button> */}
                </td>

                  {/* <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleViewOrder(order)}
                      title="View Order Details"
                    >
                      View
                    </button>
                  </td> */}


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

export default StaffNotAvailableMenu;
