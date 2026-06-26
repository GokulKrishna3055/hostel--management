import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const RoomAllocationManager = () => {
  const [allocations, setAllocations] = useState([]);
  const [editingId, setEditingId] = useState(null); // For updating records
  const [formData, setFormData] = useState({
    student_id: '',
    room_id: '',
    allocation_date: '',
  });

  // Fetch all room allocations
  const fetchAllocations = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/room_allocation');
      setAllocations(response.data);
    } catch (error) {
      console.error('Error fetching room allocations', error);
    }
  };

  // Add or Update Room Allocation Record
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing allocation
        await axios.put(`http://localhost:5000/api/room_allocation/${editingId}`, formData);
        alert('Room allocation updated successfully!');
        setEditingId(null);
      } else {
        // Add new allocation
        await axios.post('http://localhost:5000/api/room_allocation', formData);
        alert('Room allocated successfully!');
      }
      fetchAllocations(); // Refresh the table
      resetForm();
    } catch (error) {
      console.error('Error saving room allocation', error);
    }
  };

  // Delete Room Allocation Record
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/room_allocation/${id}`);
      alert('Room allocation deleted successfully!');
      fetchAllocations(); // Refresh the table
    } catch (error) {
      console.error('Error deleting room allocation', error);
    }
  };

  // Load record for editing
  const handleEdit = (allocation) => {
    setEditingId(allocation.allocation_id);
    setFormData({
      student_id: allocation.student_id,
      room_id: allocation.room_id,
      allocation_date: allocation.allocation_date,
    });
  };

  // Reset the form
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      student_id: '',
      room_id: '',
      allocation_date: '',
    });
  };

  // Fetch records on component mount
  useEffect(() => {
    fetchAllocations();
  }, []);

  return (
    <Container>
      <h2>{editingId ? 'Update Room Allocation' : 'Allocate Room'}</h2>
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
        <Form.Group controlId="room_id">
          <Form.Label>Room ID</Form.Label>
          <Form.Control
            type="number"
            value={formData.room_id}
            onChange={(e) => setFormData({ ...formData, room_id: e.target.value })}
            placeholder="Enter Room ID"
            required
          />
        </Form.Group>
        <Form.Group controlId="allocation_date">
          <Form.Label>Allocation Date</Form.Label>
          <Form.Control
            type="date"
            value={formData.allocation_date}
            onChange={(e) => setFormData({ ...formData, allocation_date: e.target.value })}
            required
          />
        </Form.Group>
        <Button type="submit" className="mt-3">
          {editingId ? 'Update Allocation' : 'Allocate Room'}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={resetForm} className="mt-3 ms-3">
            Cancel
          </Button>
        )}
      </Form>

      <h2 className="mt-5">Room Allocation Records</h2>
      {allocations.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Room ID</th>
              <th>Allocation Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allocations.map((allocation) => (
              <tr key={allocation.allocation_id}>
                <td>{allocation.allocation_id}</td>
                <td>{allocation.student_id}</td>
                <td>{allocation.room_id}</td>
                <td>{allocation.allocation_date}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(allocation)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(allocation.allocation_id)}>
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

export default RoomAllocationManager;
