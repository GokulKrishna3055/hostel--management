import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Table, Container } from 'react-bootstrap';

const AttendanceByStudent = () => {
  const [studentId, setStudentId] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/attendance-by-student', {
        params: { studentId },
      });
      setAttendanceRecords(response.data);
    } catch (error) {
      console.error('Error fetching attendance records', error);
    }
  };

  return (
    <Container>
      <h2>Search Attendance by Student</h2>
      <Form>
        <Form.Group controlId="studentId">
          <Form.Label>Student ID</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
        </Form.Group>
        <Button onClick={fetchAttendance} className="mt-3">Search</Button>
      </Form>
      {attendanceRecords.length > 0 ? (
        <Table striped bordered hover className="mt-5">
          <thead>
            <tr>
              <th>Attendance ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Leave Reason</th>
              <th>Leave Start</th>
              <th>Leave End</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.attendance_id}>
                <td>{record.attendance_id}</td>
                <td>{record.attdate}</td>
                <td>{record.status}</td>
                <td>{record.leave_reason || 'N/A'}</td>
                <td>{record.leave_start || 'N/A'}</td>
                <td>{record.leave_end || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p className="mt-5">No attendance records found for this student.</p>
      )}
    </Container>
  );
};

export default AttendanceByStudent;
