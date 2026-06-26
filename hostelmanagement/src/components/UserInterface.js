import React, { useState } from "react";
import axios from "axios";

const QueryInterface = () => {
  const [queryType, setQueryType] = useState("studentsByRoom"); // Default query type
  const [queryParam, setQueryParam] = useState(""); // User's input
  const [queryParamTwo, setQueryParamTwo] = useState(""); // Second parameter for specific queries
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  // Handle query submission
  const handleQuery = async (e) => {
    e.preventDefault();
    setError("");
    setResults([]);

    try {
      let response;

      // Match the query type with backend paths
      switch (queryType) {
        case "studentsByRoom":
          response = await axios.get(`http://localhost:5000/api/query-students`, {
            params: { roomNumber: queryParam },
          });
          break;

        case "paymentsByStudent":
          response = await axios.get(`http://localhost:5000/api/query-payments`, {
            params: { studentId: queryParam },
          });
          break;

        case "attendanceByStudent":
          response = await axios.get(`http://localhost:5000/api/query-attendance`, {
            params: { studentId: queryParam },
          });
          break;

        case "roomsAboveCapacity":
          response = await axios.get(`http://localhost:5000/api/query-rooms-above-capacity`);
          break;

        case "leaveRequestsByStatus":
          response = await axios.get(`http://localhost:5000/api/query-leave-requests`, {
            params: { status: queryParam },
          });
          break;

        case "finesByStudent":
          response = await axios.get(`http://localhost:5000/api/query-fines`, {
            params: { studentId: queryParam },
          });
          break;

        case "staffWithHighSalary":
          response = await axios.get(`http://localhost:5000/api/query-high-salary`, {
            params: { minSalary: queryParam },
          });
          break;

        case "studentsWithPendingPayments":
          response = await axios.get(`http://localhost:5000/api/query-pending-payments`);
          break;

        case "studentsByRoomType":
          response = await axios.get(`http://localhost:5000/api/query-students-by-room-type`, {
            params: { roomType: queryParam },
          });
          break;

        case "studentLeaveRequests":
          response = await axios.get(`http://localhost:5000/api/query-student-leave-requests`, {
            params: { studentId: queryParam },
          });
          break;

        case "totalFinesByStudent":
          response = await axios.get(`http://localhost:5000/api/query-total-fines`);
          break;

        case "checkinByDateRange":
          response = await axios.get(`http://localhost:5000/api/query-checkin-date-range`, {
            params: { startDate: queryParam, endDate: queryParamTwo },
          });
          break;

        case "paymentsAfterDueDate":
          response = await axios.get(`http://localhost:5000/api/query-payments-after-due`);
          break;

        case "roomAllocationByType":
          response = await axios.get(`http://localhost:5000/api/query-room-allocation`);
          break;

        case "staffByRole":
          response = await axios.get(`http://localhost:5000/api/query-staff-by-role`, {
            params: { role: queryParam },
          });
          break;

        // New queries added
        case "studentPaymentFines":
          response = await axios.get(`http://localhost:5000/api/query-student-payment-fines`);
          break;

        case "studentsRoomAllocations":
          response = await axios.get(`http://localhost:5000/api/query-students-room-allocations`);
          break;

        case "attendancePaymentStatus":
          response = await axios.get(`http://localhost:5000/api/query-attendance-payment-status`);
          break;

        default:
          throw new Error("Unknown query type.");
      }

      setResults(response.data);
    } catch (err) {
      setError("No results found or an error occurred.");
    }
  };

  return (
    <div className="container">
      <h2>Query Database</h2>
      <form onSubmit={handleQuery}>
        {/* Dropdown to select query type */}
        <div className="form-group">
          <label htmlFor="queryType">Select Query Type:</label>
          <select
            className="form-control"
            id="queryType"
            value={queryType}
            onChange={(e) => setQueryType(e.target.value)}
          >
            <option value="studentsByRoom">Find Students by Room Number</option>
            <option value="paymentsByStudent">Get Payment Info by Student ID</option>
            <option value="attendanceByStudent">Check Attendance by Student ID</option>
            <option value="roomsAboveCapacity">Find Rooms Exceeding Capacity</option>
            <option value="leaveRequestsByStatus">Leave Requests by Status</option>
            <option value="finesByStudent">Fines for a Student</option>
            <option value="staffWithHighSalary">Staff with High Salary</option>
            <option value="studentsWithPendingPayments">Students with Pending Payments</option>
            <option value="studentsByRoomType">Find Students by Room Type</option>
            <option value="studentLeaveRequests">Get Leave Requests for a Student</option>
            <option value="totalFinesByStudent">Get Total Fines for Students</option>
            <option value="checkinByDateRange">Find Students Checked In By Date Range</option>
            <option value="paymentsAfterDueDate">Get Payments Made After Due Date</option>
            <option value="roomAllocationByType">Room Allocation by Room Type</option>
            <option value="staffByRole">Find Staff by Role</option>
            {/* New queries added */}
            <option value="studentPaymentFines">Get Student Payments and Fines</option>
            <option value="studentsRoomAllocations">Get Students and Room Allocations</option>
            <option value="attendancePaymentStatus">Get Attendance and Payment Status</option>
          </select>
        </div>

        {/* Input field for query parameters */}
        {queryType !== "roomsAboveCapacity" &&
          queryType !== "studentsWithPendingPayments" &&
          queryType !== "totalFinesByStudent" &&
          queryType !== "paymentsAfterDueDate" &&
          queryType !== "roomAllocationByType" && (
            <div className="form-group">
              <label htmlFor="queryParam">
                {queryType === "studentsByRoom" && "Enter Room Number:"}
                {queryType === "paymentsByStudent" && "Enter Student ID:"}
                {queryType === "attendanceByStudent" && "Enter Student ID:"}
                {queryType === "leaveRequestsByStatus" && "Enter Leave Status (Pending/Approved):"}
                {queryType === "finesByStudent" && "Enter Student ID:"}
                {queryType === "staffWithHighSalary" && "Enter Minimum Salary:"}
                {queryType === "studentsByRoomType" && "Enter Room Type (e.g., Single, Double):"}
                {queryType === "studentLeaveRequests" && "Enter Student ID:"}
                {queryType === "checkinByDateRange" && "Enter Start Date (YYYY-MM-DD):"}
                {queryType === "staffByRole" && "Enter Role (e.g., Warden, Cleaner):"}
                {queryType === "studentPaymentFines" && "Enter Student ID:"}
                {queryType === "studentsRoomAllocations" && "Enter Room ID:"}
                {queryType === "attendancePaymentStatus" && "Enter Student ID:"}
              </label>
              <input
                type="text"
                className="form-control"
                id="queryParam"
                value={queryParam}
                onChange={(e) => setQueryParam(e.target.value)}
                required
                placeholder="Enter your value here"
              />
            </div>
          )}

        {queryType === "checkinByDateRange" && (
          <div className="form-group">
            <label htmlFor="queryParamTwo">Enter End Date (YYYY-MM-DD):</label>
            <input
              type="text"
              className="form-control"
              id="queryParamTwo"
              value={queryParamTwo}
              onChange={(e) => setQueryParamTwo(e.target.value)}
              required
              placeholder="Enter end date here"
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary mt-3">
          Search
        </button>
      </form>

      {/* Error Message */}
      {error && <p className="text-danger mt-3">{error}</p>}

      {/* Display Results in Table */}
      <div className="mt-3">
        {results.length > 0 ? (
          <table className="table table-bordered">
            <thead>
              <tr>
                {Object.keys(results[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <tr key={index}>
                  {Object.values(result).map((value, idx) => (
                    <td key={idx}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-warning">No records found.</p>
        )}
      </div>
    </div>
  );
};

export default QueryInterface;
