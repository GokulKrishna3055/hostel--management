import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Table, Container } from 'react-bootstrap';

const RoomDetails = () => {
  const [roomNumber, setRoomNumber] = useState('');
  const [roomDetails, setRoomDetails] = useState([]);

  // Function to fetch room details based on the room number
  const fetchRoomDetails = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/room-details', {
        params: { roomNumber },  // Passing room number as query parameter
      });
      setRoomDetails(response.data);  // Setting the response data to the roomDetails state
    } catch (error) {
      console.error('Error fetching room details', error);
    }
  };

  return (
    <Container>
      <h2>Search Room Details</h2>
      
      {/* Form to input room number and fetch details */}
      <Form>
        <Form.Group controlId="roomNumber">
          <Form.Label>Room Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Room Number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)} // Handle input changes
          />
        </Form.Group>
        <Button onClick={fetchRoomDetails} className="mt-3">Search</Button>
      </Form>

      {/* If room details are found, display them in a table */}
      {roomDetails.length > 0 ? (
        <Table striped bordered hover className="mt-5">
          <thead>
            <tr>
              <th>Room ID</th>
              <th>Room Type</th>
              <th>Capacity</th>
              <th>Available Beds</th>
            </tr>
          </thead>
          <tbody>
            {roomDetails.map((room) => (
              <tr key={room.room_id}>
                <td>{room.room_id}</td>
                <td>{room.room_type}</td>
                <td>{room.capacity}</td>
                <td>{room.available_beds}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No room details found for the given room number.</p>
      )}
    </Container>
  );
};

export default RoomDetails;
