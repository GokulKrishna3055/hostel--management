import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Container } from 'react-bootstrap';

const StaffManager = () => {
  const [staffList, setStaffList] = useState([]);
  const [editingStaff, setEditingStaff] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    role: '',
    salary: '',
  });

  // Fetch all staff records
  const fetchStaff = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/staff');
      setStaffList(response.data);
    } catch (error) {
      console.error('Error fetching staff records', error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStaff) {
        // Update staff
        await axios.put(`http://localhost:5000/api/staff/${editingStaff.staff_id}`, formData);
        alert('Staff updated successfully!');
        setEditingStaff(null);
      } else {
        // Add new staff
        await axios.post('http://localhost:5000/api/staff', formData);
        alert('Staff added successfully!');
      }
      fetchStaff();
      resetForm();
    } catch (error) {
      console.error('Error saving staff', error);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/staff/${id}`);
      alert('Staff deleted successfully!');
      fetchStaff();
    } catch (error) {
      console.error('Error deleting staff record', error);
    }
  };

  // Handle edit
  const handleEdit = (staff) => {
    setEditingStaff(staff);
    setFormData({
      name: staff.name,
      email: staff.email,
      phone_number: staff.phone_number,
      role: staff.role,
      salary: staff.salary,
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone_number: '',
      role: '',
      salary: '',
    });
  };

  // Fetch staff on component mount
  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <Container>
      <h2>{editingStaff ? 'Edit Staff' : 'Add Staff'}</h2>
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
        <Form.Group controlId="role">
          <Form.Label>Role</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="salary">
          <Form.Label>Salary</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter salary"
            value={formData.salary}
            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
          />
        </Form.Group>
        <Button type="submit">{editingStaff ? 'Update Staff' : 'Add Staff'}</Button>
      </Form>

      <h2 className="mt-5">Staff Records</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff) => (
            <tr key={staff.staff_id}>
              <td>{staff.staff_id}</td>
              <td>{staff.name}</td>
              <td>{staff.email}</td>
              <td>{staff.phone_number}</td>
              <td>{staff.role}</td>
              <td>{staff.salary}</td>
              <td>
                <Button variant="warning" onClick={() => handleEdit(staff)} className="me-2">
                  Edit
                </Button>
                <Button variant="danger" onClick={() => handleDelete(staff.staff_id)}>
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

export default StaffManager;
