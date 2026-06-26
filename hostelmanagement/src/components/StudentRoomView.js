import React, { useState, useEffect } from "react";
import axios from "axios";

const StudentRoomView = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/views/student-room");
        setData(response.data);
      } catch (err) {
        setError("Failed to fetch data");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container">
      <h2>Student Room Details</h2>
      {error && <p className="text-danger">{error}</p>}
      {data.length > 0 ? (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Room Number</th>
              <th>Room Type</th>
              <th>Capacity</th>
              <th>Available Beds</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.student_id}>
                <td>{row.student_id}</td>
                <td>{row.student_name}</td>
                <td>{row.email}</td>
                <td>{row.phonenumber}</td>
                <td>{row.room_number}</td>
                <td>{row.room_type}</td>
                <td>{row.capacity}</td>
                <td>{row.available_beds}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
};

export default StudentRoomView;
