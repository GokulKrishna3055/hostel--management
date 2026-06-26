// AdminDashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';  // Updated to useNavigate
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

const AdminDashboard = () => {
  const navigate = useNavigate();  // useNavigate instead of useHistory

  const navigateTo = (path) => {
    navigate(path);  // Update from history.push to navigate
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Admin Dashboard</h1>
      <Row>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Student</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigateTo('/api/students')}
              >
                Go to Add Student
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Room</Card.Title>
              <Button variant="primary" onClick={() => navigateTo('/api/rooms')}>
                Go to Add Room
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Payment</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigateTo('/api/payments')}
              >
                Go to Add Payment
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Attendance</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigateTo('/add/attendance2')}
              >
                Go to Add Attendance
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Staff</Card.Title>
              <Button variant="primary" onClick={() => navigateTo('/api/staff')}>
                Go to Add Staff
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Leave Request</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigateTo('/api/leave_requests')}
              >
                Go to Add Leave Request
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Room Allocation</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigateTo('/api/room_allocation')}
              >
                Go to Add Room Allocation
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Fine</Card.Title>
              <Button variant="primary" onClick={() => navigateTo('/api/fines')}>
                Go to Add Fine
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Add Admin</Card.Title>
              <Button variant="primary" onClick={() => navigateTo('/api/admin')}>
                Go to Add Admin
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
