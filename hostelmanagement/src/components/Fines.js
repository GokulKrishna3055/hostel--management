import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const FinesManager = () => {
  const [fines, setFines] = useState([]);
  const [formData, setFormData] = useState({
    student_id: '',
    fine_amount: '',
    payment_id: '',
    fine_date: '',
    status: 'Pending',
    fine_reason: '',
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all fines
  const fetchFines = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/fines');
      setFines(response.data);
    } catch (error) {
      console.error('Error fetching fines', error);
    }
  };

  // Handle form submission (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Update existing fine
        await axios.put(`http://localhost:5000/api/fines/${editingId}`, formData);
        alert('Fine updated successfully!');
        setEditingId(null);
      } else {
        // Add new fine
        await axios.post('http://localhost:5000/api/fines', formData);
        alert('Fine added successfully!');
      }
      fetchFines();
      resetForm();
    } catch (error) {
      console.error('Error saving fine', error);
    }
  };

  // Delete fine
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/fines/${id}`);
      alert('Fine deleted successfully!');
      fetchFines();
    } catch (error) {
      console.error('Error deleting fine', error);
    }
  };

  // Edit fine
  const handleEdit = (fine) => {
    setEditingId(fine.fine_id);
    setFormData({
      student_id: fine.student_id,
      fine_amount: fine.fine_amount,
      payment_id: fine.payment_id,
      fine_date: fine.fine_date,
      status: fine.status,
      fine_reason: fine.reason,
    });
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      student_id: '',
      fine_amount: '',
      payment_id: '',
      fine_date: '',
      status: 'Pending',
      fine_reason: '',
    });
  };

  useEffect(() => {
    fetchFines();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Fine' : 'Add Fine'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="student_id">
          <Form.Label>Student ID</Form.Label>
          <Form.Control
            type="number"
            value={formData.student_id}
            onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
            placeholder="Enter Student ID"
            required
          />
        </Form.Group>
        <Form.Group controlId="payment_id">
          <Form.Label>Payment ID</Form.Label>
          <Form.Control
            type="number"
            value={formData.payment_id}
            onChange={(e) => setFormData({ ...formData, payment_id: e.target.value })}
            placeholder="Enter Payment ID"
            required
          />
        </Form.Group>
        <Form.Group controlId="fine_amount">
          <Form.Label>Fine Amount</Form.Label>
          <Form.Control
            type="number"
            value={formData.fine_amount}
            onChange={(e) => setFormData({ ...formData, fine_amount: e.target.value })}
            placeholder="Enter Fine Amount"
            required
          />
        </Form.Group>
        <Form.Group controlId="fine_date">
          <Form.Label>Fine Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.fine_date}
            onChange={(e) => setFormData({ ...formData, fine_date: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="status">
          <Form.Label>Status</Form.Label>
          <Form.Control
            as="select"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option>Pending</option>
            <option>Paid</option>
            <option>Waived</option>
          </Form.Control>
        </Form.Group>
        <Form.Group controlId="reason">
          <Form.Label>Reason</Form.Label>
          <Form.Control
            type="text"
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, fine_reason: e.target.value })}
            placeholder="Enter Reason for Fine"
          />
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Fine' : 'Submit Fine'}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={resetForm} className="mt-3 ms-3">
            Cancel
          </Button>
        )}
      </Form>

      <h2 className="mt-5">Fines List</h2>
      {fines.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Payment ID</th>
              <th>Fine Amount</th>
              <th>Fine Date</th>
              <th>Status</th>
              <th>Reason</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fines.map((fine) => (
              <tr key={fine.fine_id}>
                <td>{fine.fine_id}</td>
                <td>{fine.student_id}</td>
                <td>{fine.payment_id}</td>
                <td>{fine.fine_amount}</td>
                <td>{fine.fine_date}</td>
                <td>{fine.status}</td>
                <td>{fine.fine_reason}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(fine)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(fine.fine_id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No fines found.</p>
      )}
    </Container>
  );
};

export default FinesManager;
