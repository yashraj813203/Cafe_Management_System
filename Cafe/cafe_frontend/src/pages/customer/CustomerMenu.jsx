import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const dummyMenu = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Classic delight with 100% real mozzarella cheese",
    price: 299.99,
    available: true,
    image: " https://b.zmtcdn.com/data/pictures/chains/0/18401590/f1413f56508b7a90773d45db1a7d5a72.jpg?fit=around|960:500&crop=960:500;*,*",

   
  },
  {
    id: 2,
    name: "Veg Burger",
    description: "Freshly made veg burger with crunchy patty",
    price: 149.99,
    available: true,
    image: "https://m.media-amazon.com/images/I/71XkA1lAXlL._UF894,1000_QL80_.jpg",
  },
  
  
];

const CustomerMenu = () => {
  const [cart, setCart] = useState({});

  const addToCart = (item) => {
    setCart({ ...cart, [item.id]: 1 });
  };

  const increaseQty = (itemId) => {
    setCart((prevCart) => ({ ...prevCart, [itemId]: prevCart[itemId] + 1 }));
  };

  const decreaseQty = (itemId) => {
    setCart((prevCart) => {
      const updatedQty = prevCart[itemId] - 1;
      if (updatedQty < 1) {
        const { [itemId]: _, ...rest } = prevCart;
        return rest;
      }
      return { ...prevCart, [itemId]: updatedQty };
    });
  };

  return (
    <div className="container py-4">
      <h2
        className="text-center mb-4"
        style={{
          background: "linear-gradient(to right, #ff0f7b, #f89b29)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold",
        }}
      >
        Menu
      </h2>
      <div className="row">
        {dummyMenu
          .filter((item) => item.available)
          .map((item) => (
            <div className="col-md-3 mb-4" key={item.id}>
              <div className="card h-100 shadow">
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  {/* <h5 className="card-title">{item.name}</h5>
                  <p
                    className="card-text"
                    style={{
                      height: "60px", // fixed height for 3 lines
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 3, // show only 3 lines
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {item.description}
                  </p> */}
                  {/* Name with scroll */}
                  <h5
                    className="card-title"
                    style={{
                      height: "40px",
                      overflowY: "auto",
                      fontSize: "1rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {item.name}
                  </h5>

                  {/* Description with scroll */}
                  <p
                    className="card-text"
                    style={{
                      height: "60px",
                      overflowY: "auto",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item.description}
                  </p>
                  <h6 className="text-success"style={{
                      fontSize: "1.2rem"
                    }}>₹{item.price}</h6>
                  <div className="mt-auto">
                    {cart[item.id] ? (
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button
                          className="btn text-white px-3 fw-bold"
                          style={{
                            background:
                              "linear-gradient(to right, #ff0f7b, #f89b29)",
                          }}
                          onClick={() => decreaseQty(item.id)}
                        >
                          -
                        </button>
                        <span>
                          <strong>{cart[item.id]}</strong>
                        </span>
                        <button
                          className="btn text-white px-3  fw-bold"
                          style={{
                            background:
                              "linear-gradient(to right, #ff0f7b, #f89b29)",
                              
                          }}
                          onClick={() => increaseQty(item.id)}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn text-white w-100 "
                        style={{
                          background:
                            "linear-gradient(to right, #ff0f7b, #f89b29)",
                        }}
                        onClick={() => addToCart(item)}
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Future Axios call for fetching menu items */}
      {/**
        useEffect(() => {
          axios.get('/api/menu')
            .then(res => setMenu(res.data));
        }, []);
      **/}
    </div>
  );
};

export default CustomerMenu;









// import React, { useContext } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// const dummyMenu = [
//   {
//     id: 1,
//     name: "Margherita Pizza",
//     description: "Classic delight with 100% real mozzarella cheese",
//     price: 299.99,
//     available: true,
//     image:
//       "https://b.zmtcdn.com/data/pictures/chains/0/18401590/f1413f56508b7a90773d45db1a7d5a72.jpg",
//   },
//   {
//     id: 2,
//     name: "Veg Burger",
//     description: "Freshly made veg burger with crunchy patty",
//     price: 149.99,
//     available: true,
//     image:
//       "https://m.media-amazon.com/images/I/71XkA1lAXlL._UF894,1000_QL80_.jpg",
//   },
// ];

// const CustomerMenu = () => {
//   const { cart, addToCart, increaseQty, decreaseQty } =
//     useContext(CartContext);
//   const navigate = useNavigate();

//   return (
//     <div className="container py-4">
//       <h2
//         className="text-center mb-4"
//         style={{
//           background: "linear-gradient(to right, #ff0f7b, #f89b29)",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//           fontWeight: "bold",
//         }}
//       >
//         Menu
//       </h2>
//       <div className="text-end mb-3">
//         <button
//           className="btn btn-outline-primary fw-bold"
//           onClick={() => navigate("/cart")}
//         >
//           View Cart 🛒 ({Object.keys(cart).length})
//         </button>
//       </div>

//       <div className="row">
//         {dummyMenu
//           .filter((item) => item.available)
//           .map((item) => {
//             const isInCart = cart[item.id];
//             const quantity = isInCart?.quantity || 0;

//             return (
//               <div className="col-md-3 mb-4" key={item.id}>
//                 <div className="card h-100 shadow">
//                   <img
//                     src={item.image}
//                     className="card-img-top"
//                     alt={item.name}
//                     style={{ height: "200px", objectFit: "cover" }}
//                   />
//                   <div className="card-body d-flex flex-column">
//                     <h5
//                       className="card-title"
//                       style={{
//                         height: "40px",
//                         overflowY: "auto",
//                         fontSize: "1rem",
//                         marginBottom: "0.5rem",
//                       }}
//                     >
//                       {item.name}
//                     </h5>
//                     <p
//                       className="card-text"
//                       style={{
//                         height: "60px",
//                         overflowY: "auto",
//                         fontSize: "0.9rem",
//                       }}
//                     >
//                       {item.description}
//                     </p>
//                     <h6
//                       className="text-success"
//                       style={{ fontSize: "1.2rem" }}
//                     >
//                       ₹{item.price}
//                     </h6>
//                     <div className="mt-auto">
//                       {quantity > 0 ? (
//                         <div className="d-flex justify-content-center align-items-center gap-2">
//                           <button
//                             className="btn text-white px-3 fw-bold"
//                             style={{
//                               background:
//                                 "linear-gradient(to right, #ff0f7b, #f89b29)",
//                             }}
//                             onClick={() => decreaseQty(item.id)}
//                           >
//                             -
//                           </button>
//                           <span>
//                             <strong>{quantity}</strong>
//                           </span>
//                           <button
//                             className="btn text-white px-3 fw-bold"
//                             style={{
//                               background:
//                                 "linear-gradient(to right, #ff0f7b, #f89b29)",
//                             }}
//                             onClick={() => increaseQty(item.id)}
//                           >
//                             +
//                           </button>
//                         </div>
//                       ) : (
//                         <button
//                           className="btn text-white w-100 fw-bold"
//                           style={{
//                             background:
//                               "linear-gradient(to right, #ff0f7b, #f89b29)",
//                           }}
//                           onClick={() => addToCart(item)}
//                         >
//                           Add to Cart
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//       </div>
//     </div>
//   );
// };

// export default CustomerMenu;
