import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const PaymentManager = () => {
  const [payments, setPayments] = useState([]);
  const [editingId, setEditingId] = useState(null); // For updating records
  const [formData, setFormData] = useState({
    student_id: '',
    amount: '',
    payment_date: '',
    due_date: '',
    fine_amount: '',
    payment_status: 'Pending',
  });

  // Fetch all payment records
  const fetchPayments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/payments');
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments', error);
    }
  };

  // Add or Update Payment Record
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing payment
        await axios.put(`http://localhost:5000/api/payments/${editingId}`, formData);
        alert('Payment updated successfully!');
        setEditingId(null);
      } else {
        // Add new payment
        await axios.post('http://localhost:5000/api/payments', formData);
        alert('Payment added successfully!');
      }
      fetchPayments(); // Refresh the table
      resetForm();
    } catch (error) {
      console.error('Error saving payment', error);
    }
  };

  // Delete Payment Record
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/payments/${id}`);
      alert('Payment deleted successfully!');
      fetchPayments(); // Refresh the table
    } catch (error) {
      console.error('Error deleting payment', error);
    }
  };

  // Load record for editing
  const handleEdit = (payment) => {
    setEditingId(payment.payment_id);
    setFormData({
      student_id: payment.student_id,
      amount: payment.amount,
      payment_date: payment.payment_date,
      due_date: payment.due_date,
      fine_amount: payment.fine_amount,
      payment_status: payment.payment_status,
    });
  };

  // Reset the form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      student_id: '',
      amount: '',
      payment_date: '',
      due_date: '',
      fine_amount: '',
      payment_status: 'Pending',
    });
  };

  // Fetch records on component mount
  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Payment' : 'Add Payment'}</h2>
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
        <Form.Group controlId="amount">
          <Form.Label>Amount</Form.Label>
          <Form.Control
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="Enter Amount"
            required
          />
        </Form.Group>
        <Form.Group controlId="payment_date">
          <Form.Label>Payment Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.payment_date}
            onChange={(e) => setFormData({ ...formData, payment_date: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="due_date">
          <Form.Label>Due Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.due_date}
            onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="fine_amount">
          <Form.Label>Fine Amount</Form.Label>
          <Form.Control
            type="number"
            value={formData.fine_amount}
            onChange={(e) => setFormData({ ...formData, fine_amount: e.target.value })}
          />
        </Form.Group>
        <Form.Group controlId="payment_status">
          <Form.Label>Payment Status</Form.Label>
          <Form.Control
            as="select"
            value={formData.payment_status}
            onChange={(e) => setFormData({ ...formData, payment_status: e.target.value })}
          >
            <option>Pending</option>
            <option>Paid</option>
          </Form.Control>
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Payment' : 'Add Payment'}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={resetForm} className="mt-3 ms-3">
            Cancel
          </Button>
        )}
      </Form>

      <h2 className="mt-5">Payment Records</h2>
      {payments.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Amount</th>
              <th>Payment Date</th>
              <th>Due Date</th>
              <th>Fine Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.payment_id}>
                <td>{payment.payment_id}</td>
                <td>{payment.student_id}</td>
                <td>{payment.amount}</td>
                <td>{payment.payment_date}</td>
                <td>{payment.due_date}</td>
                <td>{payment.fine_amount}</td>
                <td>{payment.payment_status}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(payment)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(payment.payment_id)}>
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

export default PaymentManager;
