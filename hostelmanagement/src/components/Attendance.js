import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const AttendanceForm = () => {
  const [studentId, setStudentId] = useState('');
  const [attdate, setDate] = useState('');
  const [status, setStatus] = useState('Present');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveStart, setLeaveStart] = useState('');
  const [leaveEnd, setLeaveEnd] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [editingId, setEditingId] = useState(null); // For updating records

  // Fetch all attendance records
  const fetchRecords = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/attendance'); // Updated path
      setAttendanceRecords(response.data);
    } catch (error) {
      console.error('Error fetching attendance records', error);
    }
  };
  

  // Add or Update Attendance Record
  const handleSubmit = async (e) => {
    e.preventDefault();

    const attendanceData = {
      student_id: studentId,
      attdate,
      status,
      leave_reason: leaveReason,
      leave_start: leaveStart,
      leave_end: leaveEnd,
    };

    try {
      if (editingId) {
        // Update existing record
        await axios.put(`http://localhost:5000/api/attendance/${editingId}`, attendanceData);
        alert('Attendance updated successfully!');
        setEditingId(null);
      } else {
        // Add new record
        await axios.post('http://localhost:5000/add/attendance2', attendanceData);
        alert('Attendance added successfully!');
      }
      fetchRecords(); // Refresh records
    } catch (error) {
      console.error('Error saving attendance', error);
    }
  };

  // Delete Attendance Record
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/attendance/${id}`);
      alert('Record deleted successfully!');
      fetchRecords(); // Refresh records
    } catch (error) {
      console.error('Error deleting attendance record', error);
    }
  };

  // Load record for editing
  const handleEdit = (record) => {
    setEditingId(record.attendance_id);
    setStudentId(record.student_id);
    setDate(record.attdate);
    setStatus(record.status);
    setLeaveReason(record.leave_reason || '');
    setLeaveStart(record.leave_start || '');
    setLeaveEnd(record.leave_end || '');
  };

  // Fetch records on component mount
  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Attendance' : 'Add Attendance'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="studentId">
          <Form.Label>Student ID</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="attdate">
          <Form.Label>Date</Form.Label>
          <Form.Control
            type="date"
            value={attdate}
            onChange={(e) => setDate(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="status">
          <Form.Label>Status</Form.Label>
          <Form.Control
            as="select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Present</option>
            <option>Absent</option>
            <option>On Leave</option>
          </Form.Control>
        </Form.Group>
        <Form.Group controlId="leaveReason">
          <Form.Label>Leave Reason</Form.Label>
          <Form.Control
            type="text"
            placeholder="Leave reason (if applicable)"
            value={leaveReason}
            onChange={(e) => setLeaveReason(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="leaveStart">
          <Form.Label>Leave Start</Form.Label>
          <Form.Control
            type="date"
            value={leaveStart}
            onChange={(e) => setLeaveStart(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="leaveEnd">
          <Form.Label>Leave End</Form.Label>
          <Form.Control
            type="date"
            value={leaveEnd}
            onChange={(e) => setLeaveEnd(e.target.value)}
          />
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Attendance' : 'Add Attendance'}
        </Button>
      </Form>

      <h2 className="mt-5">Attendance Records</h2>
      {attendanceRecords.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Leave Reason</th>
              <th>Leave Start</th>
              <th>Leave End</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.attendance_id}>
                <td>{record.attendance_id}</td>
                <td>{record.student_id}</td>
                <td>{record.attdate}</td>
                <td>{record.status}</td>
                <td>{record.leave_reason || 'N/A'}</td>
                <td>{record.leave_start || 'N/A'}</td>
                <td>{record.leave_end || 'N/A'}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(record)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(record.attendance_id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No records found.</p>
      )}
    </Container>
  );
};

export default AttendanceForm;
