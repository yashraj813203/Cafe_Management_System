import React, { useEffect, useState } from "react";
import axios from "axios";

const StaffFeedback = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  useEffect(() => {
    // Dummy feedback data
    const dummyData = [
      {
        review_id: 201,
        user_id: 301,
        order_id: 401,
        name: "Aarav Verma",
        rating: 5,
        message: "Excellent service and tasty food!",
      },
      {
        review_id: 202,
        user_id: 302,
        order_id: 507,
        name: "Meera Joshi",
        rating: 4,
        message: "Great ambiance. Will visit again.",
      },
      {
        review_id: 203,
        user_id: 303,
        order_id: 403,
        name: "Rohan Desai",
        rating: 3,
        message: "Food was good, but took too long.",
      },
      {
        review_id: 204,
        user_id: 304,
        order_id: 404,
        name: "Isha Kapoor",
        rating: 2,
        message: "Didn’t like the pizza much. It was cold.",
      },
      {
        review_id: 205,
        user_id: 305,
        order_id: 405,
        name: "Vikram Sinha",
        rating: 5,
        message: "Amazing coffee and very friendly staff!",
      },
    ];

    setFeedbackList(dummyData);
  }, []);

  // useEffect(() => {
  //   axios.get("http://localhost:8080/feedback")
  //     .then(res => setFeedbackList(res.data))
  //     .catch(err => console.error("Error fetching feedback:", err));
  // }, []);

  return (
    <div className="container mt-4">
      <h3
        className="mb-4 text-center"
        style={{
          background: "linear-gradient(to right, #ff0f7b, #f89b29)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold",
        }}
      >
        Customer Feedback
      </h3>
      {feedbackList.length === 0 ? (
        <p className="text-center text-muted">No feedback submitted yet.</p>
      ) : (
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>Feedback ID</th>
              <th>Customer ID</th>
              <th>Order ID</th>
              <th>Name</th>
              <th>Rating</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {feedbackList.map((fb) => (
              <tr key={fb.review_id}>
                <td>{fb.review_id}</td>
                <td>{fb.user_id}</td>
                <td>{fb.order_id || "N/A"}</td>
                <td>{fb.name}</td>
                <td>{fb.rating}</td>
                <td>{fb.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StaffFeedback;
