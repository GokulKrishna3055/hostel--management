import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Container, Table } from 'react-bootstrap';

const RoomForm = () => {
  const [roomNumber, setRoomNumber] = useState('');
  const [roomType, setRoomType] = useState('');
  const [occupancy, setOccupancy] = useState('');
  const [availableBeds, setAvailableBeds] = useState('');
  const [rooms, setRooms] = useState([]);
  const [editingRoomId, setEditingRoomId] = useState(null);

  // Fetch all room records
  const fetchRooms = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/rooms');
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching room records', error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const roomData = {
      room_number: roomNumber,
      room_type: roomType,
      capacity: occupancy,
      available_beds: availableBeds,
    };

    try {
      if (editingRoomId) {
        // Update existing record
        await axios.put(`http://localhost:5000/api/rooms/${editingRoomId}`, roomData);
        alert('Room updated successfully!');
        setEditingRoomId(null);
      } else {
        // Add new record
        await axios.post('http://localhost:5000/api/rooms', roomData);
        alert('Room added successfully!');
      }
      fetchRooms(); // Refresh records
      resetForm(); // Reset form fields
    } catch (error) {
      console.error('Error saving room', error);
    }
  };

  // Reset form fields
  const resetForm = () => {
    setRoomNumber('');
    setRoomType('');
    setOccupancy('');
    setAvailableBeds('');
  };

  // Handle delete operation
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/rooms/${id}`);
      alert('Room deleted successfully!');
      fetchRooms(); // Refresh records
    } catch (error) {
      console.error('Error deleting room', error);
    }
  };

  // Load record for editing
  const handleEdit = (room) => {
    setEditingRoomId(room.room_id);
    setRoomNumber(room.room_number);
    setRoomType(room.room_type);
    setOccupancy(room.capacity);
    setAvailableBeds(room.available_beds);
  };

  // Fetch room records on component mount
  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <Container>
      <h2>{editingRoomId ? 'Update Room' : 'Add Room'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="roomNumber">
          <Form.Label>Room Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter room number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="roomType">
          <Form.Label>Room Type</Form.Label>
          <Form.Control
            type="text"
            placeholder="Room type (e.g., Single, Double)"
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="occupancy">
          <Form.Label>Occupancy</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter occupancy"
            value={occupancy}
            onChange={(e) => setOccupancy(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="availableBeds">
          <Form.Label>Available Beds</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter available beds"
            value={availableBeds}
            onChange={(e) => setAvailableBeds(e.target.value)}
          />
        </Form.Group><br/>
        <Button type="submit">{editingRoomId ? 'Update Room' : 'Add Room'}</Button>
      </Form>

      <h2 className="mt-5">Room Records</h2>
      {rooms.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Room Number</th>
              <th>Room Type</th>
              <th>Occupancy</th>
              <th>Available Beds</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.room_id}>
                <td>{room.room_id}</td>
                <td>{room.room_number}</td>
                <td>{room.room_type}</td>
                <td>{room.capacity}</td>
                <td>{room.available_beds}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(room)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(room.room_id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No rooms found.</p>
      )}
    </Container>
  );
};

export default RoomForm;
