import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Container } from 'react-bootstrap';

const StudentManager = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    room_id: '',
    checkin_date: '',
    checkout_date: '',
  });

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students', error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        // Update student
        await axios.put(`http://localhost:5000/api/students/${editingStudent.student_id}`, formData);
        alert('Student updated successfully!');
        setEditingStudent(null);
      } else {
        // Add new student
        await axios.post('http://localhost:5000/api/students', formData);
        alert('Student added successfully!');
      }
      fetchStudents();
      resetForm();
    } catch (error) {
      console.error('Error saving student', error);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      alert('Student deleted successfully!');
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student', error);
    }
  };

  // Handle edit
  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      phone_number: student.phonenumber,
      room_id: student.room_id,
      checkin_date: student.checkin_date,
      checkout_date: student.checkout_date,
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone_number: '',
      room_id: '',
      check_in_date: '',
      check_out_date: '',
    });
  };

  // Fetch students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <Container>
      <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="phone_number">
          <Form.Label>Phone Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter phone number"
            value={formData.phone_number}
            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="room_id">
          <Form.Label>Room</Form.Label>
          <Form.Control
            type="number"
            placeholder="Room ID"
            value={formData.room_id}
            onChange={(e) => setFormData({ ...formData, room_id: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="check_in_date">
          <Form.Label>Check-in Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.check_in_date}
            onChange={(e) => setFormData({ ...formData, checkin_date: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="check_out_date">
          <Form.Label>Check-out Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.check_out_date}
            onChange={(e) => setFormData({ ...formData, checkout_date: e.target.value })}
          />
        </Form.Group>
        <Button type="submit">{editingStudent ? 'Update Student' : 'Add Student'}</Button>
      </Form>

      <h2 className="mt-5">Student Records</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Room ID</th>
            <th>Check-in Date</th>
            <th>Check-out Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phonenumber}</td>
              <td>{student.room_id}</td>
              <td>{student.checkin_date}</td>
              <td>{student.checkout_date}</td>
              <td>
                <Button variant="warning" onClick={() => handleEdit(student)} className="me-2">
                  Edit
                </Button>
                <Button variant="danger" onClick={() => handleDelete(student.student_id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default StudentManager;
