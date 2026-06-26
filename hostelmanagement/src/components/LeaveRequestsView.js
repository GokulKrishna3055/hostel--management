import React, { useState, useEffect } from "react";
import axios from "axios";

const LeaveRequestsView = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  // Fetch leave requests from the backend
  useEffect(() => {
    const fetchLeaveRequests = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/views/leave-requests");
        setData(response.data); // Set data from the response
        setError(""); // Clear previous errors
      } catch (err) {
        setError("Failed to fetch leave requests.");
      }
    };

    fetchLeaveRequests();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Leave Requests</h2>
      {error && <p className="text-danger">{error}</p>}
      {data.length > 0 ? (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Leave ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Leave Start</th>
              <th>Leave End</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.leave_id}>
                <td>{row.leave_id}</td>
                <td>{row.student_name}</td>
                <td>{row.email}</td>
                <td>{row.leave_start}</td>
                <td>{row.leave_end}</td>
                <td>{row.reason}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No leave requests found.</p>
      )}
    </div>
  );
};

export default LeaveRequestsView;
