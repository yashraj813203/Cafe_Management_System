import { Link, useNavigate } from "react-router-dom";
import {
  BsPencilSquare,
  BsBoxArrowInRight,
  BsJournalCheck,
  BsBoxArrowRight,
  BsPersonCircle,
} from "react-icons/bs";
import { MdDashboard } from "react-icons/md";

import { FaRupeeSign } from "react-icons/fa";
import { VscFeedback } from "react-icons/vsc";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("name");

  const logoutHandler = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    navigate("/");
  };

  // Dark Blue color for header background
  const navbarStyle = {
    background: "linear-gradient(to right, #ff0f7b, #f89b29)",
  };

  const iconStyle = {
    marginRight: "5px",
    verticalAlign: "middle",
    fontSize: "1.15em",
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light" style={navbarStyle}>
      <div className="container-fluid">
        <Link
          to="/"
          className="navbar-brand fw-bold d-flex align-items-center text-light"
          style={{ letterSpacing: "0.04em" }}
        >
          CafeAmore
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ outlineOffset: "2px" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto d-flex align-items-center">
            {/* When not logged in */}
            {!token && (
              <>
                <li className="nav-item">
                  <Link
                    to="/register"
                    className="nav-link d-flex align-items-center text-light"
                  >
                    <BsPencilSquare style={iconStyle} /> Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className="nav-link d-flex align-items-center text-light"
                  >
                    <BsBoxArrowInRight style={iconStyle} /> Login
                  </Link>
                </li>
              </>
            )}

            {/* Customer links */}
            {token && role === "customer" && (
              <>
                <li className="nav-item">
                  <Link
                    to="/customer/customer-menu"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <MdDashboard style={iconStyle} />
                    Menu
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/customer/view-orders"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <BsJournalCheck style={iconStyle} /> Orders
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/customer/view-cart"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-cart-check-fill" style={iconStyle} /> Cart
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/customer/add-feedback"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-person-fill-check" style={iconStyle} />{" "}
                    Feedback
                  </Link>
                </li>

                {/*
                <li className="nav-item">
                  <Link
                    to="/---------------path--------------------------"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <BsQuestionCircle style={iconStyle} /> Help&Support
                  </Link>
                </li> */}
                <li className="nav-item">
                  <button
                    onClick={logoutHandler}
                    className="btn d-flex align-items-center fw-semibold ms-2"
                    type="button"
                    style={{
                      letterSpacing: "-0.02em",
                      // backgroundColor: "#ff5400", // red background
                      background: "linear-gradient(to right, #ff0f7b, #f89b29)",
                      color: "#fff", // white text
                      border: "none",
                    }}
                  >
                    <BsBoxArrowRight style={iconStyle} /> Logout
                  </button>
                </li>

                {/* Username at right end */}
                {username && (
                  <li
                    className="nav-item ms-3 fw-semibold text-light"
                    style={{ userSelect: "none", whiteSpace: "nowrap" }}
                  >
                    <span>
                      <BsPersonCircle style={iconStyle} />
                      Hello,{" "}
                      {username.charAt(0).toUpperCase() + username.slice(1)}
                    </span>
                  </li>
                )}
              </>
            )}

            {/* Admin links */}
            {token && role === "admin" && (
              <>
                {/* <li className="nav-item dropdown">
                <a
                className="nav-link dropdown-toggle text-light d-flex align-items-center"
                href="#"
                id="registerDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ fontWeight: 500 }}
                >
                <i className="bi bi-person-plus-fill me-2" style={iconStyle} />
                Register
                </a>
                <ul className="dropdown-menu" aria-labelledby="registerDropdown">
                    <li>
                    <Link
                    to="/admin/register-admin"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                   <i className="bi bi-person-plus-fill" style={iconStyle} /> Register Admin
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/register-staff"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-person-plus-fill"  style={iconStyle} /> Register Staff
                  </Link>
                </li>
                </ul>
              </li> */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-light d-flex align-items-center"
                    href="#"
                    id="registerDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ fontWeight: 500 }}
                  >
                    <i
                      className="bi bi-person-plus-fill me-2"
                      style={iconStyle}
                    />
                    Register
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="registerDropdown"
                  >
                    <li>
                      <Link
                        to="/admin/register-admin"
                        className="dropdown-item"
                      >
                        Register Admin
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/register-staff"
                        className="dropdown-item"
                      >
                        Register Staff
                      </Link>
                    </li>
                  </ul>
                </li>

                {/* <li className="nav-item">
                  <Link
                    to="/admin/add-menu"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i
                      className="bi bi-file-earmark-plus-fill"
                      style={iconStyle}
                    />{" "}
                    Add Menu
                  </Link>
                </li> */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-light d-flex align-items-center"
                    href="#"
                    id="menuDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ fontWeight: 500 }}
                  >
                    <i
                      className="bi bi-file-earmark-plus-fill"
                      style={iconStyle}
                    />
                    Menu
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="registerDropdown"
                  >
                    <li>
                      <Link
                        to="/admin/add-menu"
                        className="dropdown-item"
                      >
                        Add Menu
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/view-available-menu"
                        className="dropdown-item"
                      >
                        Instock Menu
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/view-not-available-menu"
                        className="dropdown-item"
                      >
                        Out of stock Menu
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link
                    to="/admin/user-details"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-person-lines-fill" style={iconStyle} />{" "}
                    Users
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/admin/view-orders"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-list-ul" style={iconStyle} /> Orders
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/admin/view-payments"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <FaRupeeSign style={iconStyle} /> Payments
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/admin/view-feedback"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-person-fill-check" style={iconStyle} />{" "}
                    Feedback
                  </Link>
                </li>

                {/* Help & Support */}
                {/* <li className="nav-item">
                  <Link
                    to="/help-support"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <BsQuestionCircle style={iconStyle} /> Help & Support
                  </Link>
                </li> */}

                <li className="nav-item">
                  <button
                    onClick={logoutHandler}
                    className="btn btn-danger d-flex align-items-center fw-semibold ms-2"
                    style={{
                      background: "linear-gradient(to right, #ff0f7b, #f89b29)",
                    }}
                    type="button"
                  >
                    <BsBoxArrowRight style={iconStyle} /> Logout
                  </button>
                </li>
                {/* Username at right end */}
                {username && (
                  <li
                    className="nav-item ms-3 fw-semibold text-light"
                    style={{ userSelect: "none", whiteSpace: "nowrap" }}
                  >
                    <span>
                      <BsPersonCircle style={iconStyle} />
                      Hello,{" "}
                      {username.charAt(0).toUpperCase() + username.slice(1)}
                    </span>
                  </li>
                )}
              </>
            )}
            {/* Staff links */}
            {token && role === "staff" && (
              <>
                {/* <li className="nav-item">
                  <Link
                    to="/staff/orders-list"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i class="bi bi-bag-check-fill" style={iconStyle} /> Orders
                  </Link>
                </li> */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-light d-flex align-items-center"
                    href="#"
                    id="menuDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ fontWeight: 500 }}
                  >
                    <i
                      className="bi bi-file-earmark-plus-fill"
                      style={iconStyle}
                    />
                    Orders
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="registerDropdown"
                  >
                    <li>
                      <Link
                        to="/staff/view-pending-orders"
                        className="dropdown-item"
                      >
                        Pending Orders
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/staff/view-fulfilled-orders"
                        className="dropdown-item"
                      >
                        Fullfilled Orders
                      </Link>
                    </li>
                  </ul>
                </li>


                {/* <li className="nav-item">
                  <Link
                    to="/staff/update-menu"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-fork-knife" style={iconStyle} /> Update
                    Menu
                  </Link>
                </li> */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle text-light d-flex align-items-center"
                    href="#"
                    id="menuDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ fontWeight: 500 }}
                  >
                    <i
                      className="bi bi-file-earmark-plus-fill"
                      style={iconStyle}
                    />
                    Menu
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="registerDropdown"
                  >
                    <li>
                      <Link
                        to="/staff/view-available-menu"
                        className="dropdown-item"
                      >
                        Instock Menu
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/staff/view-not-available-menu"
                        className="dropdown-item"
                      >
                        Out of stock Menu
                      </Link>
                    </li>
                  </ul>
                </li>

                {/* <li className="nav-item">
                  <Link
                    to="/staff/view-payments"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <FaRupeeSign style={iconStyle} /> Payments
                  </Link>
                </li> */}

                <li className="nav-item">
                  <Link
                    to="/staff/view-feedback"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <i className="bi bi-person-fill-check" style={iconStyle} />{" "}
                    Feedback
                  </Link>
                </li>

                {/* Help & Support */}
                {/* <li className="nav-item">
                  <Link
                    to="/help-support"
                    className="nav-link d-flex align-items-center text-light"
                    style={{ fontWeight: 500 }}
                  >
                    <BsQuestionCircle style={iconStyle} /> Help & Support
                  </Link>
                </li> */}

                <li className="nav-item">
                  <button
                    onClick={logoutHandler}
                    className="btn btn-danger d-flex align-items-center fw-semibold ms-2"
                    style={{
                      background: "linear-gradient(to right, #ff0f7b, #f89b29)",
                    }}
                    type="button"
                  >
                    <BsBoxArrowRight style={iconStyle} /> Logout
                  </button>
                </li>
                {/* Username at right end */}
                {username && (
                  <li
                    className="nav-item ms-3 fw-semibold text-light"
                    style={{ userSelect: "none", whiteSpace: "nowrap" }}
                  >
                    <span>
                      <BsPersonCircle style={iconStyle} />
                      Hello,{" "}
                      {username.charAt(0).toUpperCase() + username.slice(1)}
                    </span>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
