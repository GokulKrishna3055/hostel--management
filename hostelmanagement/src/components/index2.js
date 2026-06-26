import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Table, Container } from 'react-bootstrap';

const PaymentsByStudent = () => {
  const [studentId, setStudentId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/payments-by-date-range', {
        params: { studentId, startDate, endDate },
      });
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments', error);
    }
  };

  return (
    <Container>
      <h2>Search Payments by Student</h2>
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
        <Form.Group controlId="startDate">
          <Form.Label>Start Date</Form.Label>
          <Form.Control
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="endDate">
          <Form.Label>End Date</Form.Label>
          <Form.Control
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </Form.Group>
        <Button onClick={fetchPayments} className="mt-3">Search</Button>
      </Form>
      {payments.length > 0 ? (
        <Table striped bordered hover className="mt-5">
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Amount</th>
              <th>Payment Date</th>
              <th>Fine Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.payment_id}>
                <td>{payment.payment_id}</td>
                <td>{payment.amount}</td>
                <td>{payment.payment_date}</td>
                <td>{payment.fine_amount}</td>
                <td>{payment.payment_status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p className="mt-5">No payments found for this student.</p>
      )}
    </Container>
  );
};

export default PaymentsByStudent;
