import React, { useState, useEffect } from "react";
import axios from "axios";

const AttendanceSummaryView = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  // Fetch attendance summary from the backend
  useEffect(() => {
    const fetchAttendanceSummary = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/views/attendance-summary");
        setData(response.data); // Set data from the response
        setError(""); // Clear previous errors
      } catch (err) {
        setError("Failed to fetch attendance summary.");
      }
    };

    fetchAttendanceSummary();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Attendance Summary</h2>
      {error && <p className="text-danger">{error}</p>}
      {data.length > 0 ? (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Total Days</th>
              <th>Days Present</th>
              <th>Days Absent</th>
              <th>Days On Leave</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.student_id}>
                <td>{row.student_id}</td>
                <td>{row.student_name}</td>
                <td>{row.total_days}</td>
                <td>{row.days_present}</td>
                <td>{row.days_absent}</td>
                <td>{row.days_on_leave}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No attendance summary available.</p>
      )}
    </div>
  );
};

export default AttendanceSummaryView;
