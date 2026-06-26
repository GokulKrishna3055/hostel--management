import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Table, Container } from 'react-bootstrap';

const StudentsByRoom = () => {
  const [roomId, setRoomId] = useState('');  // Default to an empty string
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    // Ensure roomId is a valid number before making the request
    const roomIdInt = parseInt(roomId, 10);

    // Check if roomId is valid
    if (isNaN(roomIdInt) || roomIdInt <= 0) {
      alert("Please enter a valid room ID.");
      return;  // Exit the function if the roomId is invalid
    }

    try {
      const response = await axios.get('http://localhost:5000/api/studentsbyroom', { 
        params: { roomId: roomIdInt },  // Pass as an integer
      });
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students', error);
    }
  };

  return (
    <Container>
      <h2>Search Students by Room</h2>
      <Form>
        <Form.Group controlId="roomId">
          <Form.Label>Room ID</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)} // Set roomId as string
          />
        </Form.Group>
        <Button onClick={fetchStudents} className="mt-3">Search</Button>
      </Form>
      <Table className="mt-5" striped bordered hover>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phonenumber}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default StudentsByRoom;
