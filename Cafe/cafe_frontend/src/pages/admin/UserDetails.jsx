import React, { useEffect, useState } from "react";

const UserDetails = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    // Dummy order data
    setUsers([
      {
        id: 1,
        f_name: "Aelric",
        l_name: "Stormborn",
        email: "aelric@myrealm.com",
        password: "********",
        phone: "9990011223",
        role: "ADMIN",
      },
      {
        id: 2,
        f_name: "Lyra",
        l_name: "Moonshade",
        email: "lyra@shadowguild.org",
        password: "********",
        phone: "8881122334",
        role: "STAFF",
      },
      {
        id: 3,
        f_name: "Kael",
        l_name: "Nightwind",
        email: "kael@darkmail.net",
        password: "********",
        phone: "7772233445",
        role: "CUSTOMER",
      },
      {
        id: 4,
        f_name: "Zara",
        l_name: "Flameheart",
        email: "zara@inferno.co",
        password: "********",
        phone: "6663344556",
        role: "CUSTOMER",
      },
      {
        id: 5,
        f_name: "Dorian",
        l_name: "Ironfist",
        email: "dorian@vaultstone.com",
        password: "********",
        phone: "5554455667",
        role: "STAFF",
      },
    ]);
  }, []);
  const handleDelete = (userId) => {
    alert(`User id ${userId} deleted (mock).`);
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
        All Users
      </h2>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-light"
           >
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  {user.f_name} {user.l_name}
                </td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.phone}</td>
                <td>
                  <span
                    className={`badge bg-${
                      user.role === "ADMIN"
                        ? "danger"
                        : user.role === "STAFF"
                        ? "primary"
                        : "success"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-danger me-2"
                    onClick={() => handleDelete(user.id)}
                    title="Delete menu"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDetails;
