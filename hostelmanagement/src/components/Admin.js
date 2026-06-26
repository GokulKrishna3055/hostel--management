import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const AdminManager = () => {
  const [admins, setAdmins] = useState([]);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    role: 'Admin',
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all admins
  const fetchAdmins = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:5000/api/admin');
      setAdmins(response.data);
    } catch (err) {
      setError('Failed to fetch admin records.');
      console.error('Error fetching admins:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        // Update existing admin
        await axios.put(`http://localhost:5000/api/admin/${editingId}`, formData);
        alert('Admin updated successfully!');
        setEditingId(null);
      } else {
        // Add new admin
        await axios.post('http://localhost:5000/api/admin', formData);
        alert('Admin added successfully!');
      }
      fetchAdmins();
      resetForm();
    } catch (err) {
      setError('Failed to save admin record.');
      console.error('Error saving admin:', err.message);
    }
  };

  // Delete admin
  const handleDelete = async (id) => {
    setError('');
    try {
      await axios.delete(`http://localhost:5000/api/admin/${id}`);
      alert('Admin deleted successfully!');
      fetchAdmins();
    } catch (err) {
      setError('Failed to delete admin record.');
      console.error('Error deleting admin:', err.message);
    }
  };

  // Edit admin
  const handleEdit = (admin) => {
    setEditingId(admin.admin_id);
    setFormData({
      username: admin.username,
      password: '',
      email: admin.email,
      role: admin.role,
    });
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      username: '',
      password: '',
      email: '',
      role: 'Admin',
    });
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Admin' : 'Add Admin'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="username">
          <Form.Label>Username</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter admin username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="password">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder={editingId ? 'Enter new password' : 'Enter password'}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required={!editingId}
          />
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="role">
          <Form.Label>Role</Form.Label>
          <Form.Control
            as="select"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option>Admin</option>
            <option>Moderator</option>
          </Form.Control>
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Admin' : 'Add Admin'}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={resetForm} className="mt-3 ms-3">
            Cancel
          </Button>
        )}
      </Form>

      <h2 className="mt-5">Admin List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : admins.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.admin_id}>
                <td>{admin.admin_id}</td>
                <td>{admin.username}</td>
                <td>{admin.email}</td>
                <td>{admin.role}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(admin)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(admin.admin_id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No admins found.</p>
      )}
    </Container>
  );
};

export default AdminManager;
