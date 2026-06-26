import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const LeaveRequestManager = () => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [formData, setFormData] = useState({
    student_id: '',
    leave_start: '',
    leave_end: '',
    reason: '',
    status: 'Pending',
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all leave requests
  const fetchLeaveRequests = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/leave_requests');
      setLeaveRequests(response.data);
    } catch (error) {
      console.error('Error fetching leave requests', error);
    }
  };

  // Handle form submission (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Update existing leave request
        await axios.put(`http://localhost:5000/api/leave_requests/${editingId}`, formData);
        alert('Leave request updated successfully!');
        setEditingId(null);
      } else {
        // Add new leave request
        await axios.post('http://localhost:5000/api/leave_requests', formData);
        alert('Leave request added successfully!');
      }
      fetchLeaveRequests();
      resetForm();
    } catch (error) {
      console.error('Error saving leave request', error);
    }
  };

  // Delete leave request
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/leave_requests/${id}`);
      alert('Leave request deleted successfully!');
      fetchLeaveRequests();
    } catch (error) {
      console.error('Error deleting leave request', error);
    }
  };

  // Edit leave request
  const handleEdit = (request) => {
    setEditingId(request.leave_id);
    setFormData({
      student_id: request.student_id,
      leave_start: request.leave_start,
      leave_end: request.leave_end,
      reason: request.reason,
      status: request.status,
    });
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      student_id: '',
      leave_start: '',
      leave_end: '',
      reason: '',
      status: 'Pending',
    });
  };

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Leave Request' : 'Add Leave Request'}</h2>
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
        <Form.Group controlId="leave_start">
          <Form.Label>Leave Start</Form.Label>
          <Form.Control
            type="date"
            value={formData.leave_start}
            onChange={(e) => setFormData({ ...formData, leave_start: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="leave_end">
          <Form.Label>Leave End</Form.Label>
          <Form.Control
            type="date"
            value={formData.leave_end}
            onChange={(e) => setFormData({ ...formData, leave_end: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group controlId="reason">
          <Form.Label>Reason</Form.Label>
          <Form.Control
            type="text"
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            placeholder="Enter Reason"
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
            <option>Approved</option>
            <option>Rejected</option>
          </Form.Control>
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Leave Request' : 'Submit Leave Request'}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={resetForm} className="mt-3 ms-3">
            Cancel
          </Button>
        )}
      </Form>

      <h2 className="mt-5">Leave Requests</h2>
      {leaveRequests.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Leave Start</th>
              <th>Leave End</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((request) => (
              <tr key={request.leave_id}>
                <td>{request.leave_id}</td>
                <td>{request.student_id}</td>
                <td>{request.leave_start}</td>
                <td>{request.leave_end}</td>
                <td>{request.reason}</td>
                <td>{request.status}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(request)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(request.leave_id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No leave requests found.</p>
      )}
    </Container>
  );
};

export default LeaveRequestManager;
