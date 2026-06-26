import React from 'react';
import { Button, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Indexing = () => {
  const navigate = useNavigate();

  // Functions to navigate to the respective index pages
  const handleRoomDetailsIndex = () => {
    navigate('/index1');  // Navigate to index.js
  };

  const handleAttendanceByStudentIndex = () => {
    navigate('/index2');  // Navigate to index2.js
  };

  const handlePaymentsByStudentAndDateRangeIndex = () => {
    navigate('/index3');  // Navigate to index3.js
  };

  const handleStudentsByRoomIndex = () => {
    navigate('/index4');  // Navigate to index4.js
  };

  return (
    <Container>
      <h2 className="text-center my-4">Indexing Queries</h2>
      <Row className="justify-content-center">
        <Col md={4}>
          <Button variant="primary" className="mb-3" onClick={handleRoomDetailsIndex}>
            Room Details by Room Number
          </Button>
        </Col>
        <Col md={4}>
          <Button variant="secondary" className="mb-3" onClick={handleAttendanceByStudentIndex}>
            Attendance by Student
          </Button>
        </Col>
        <Col md={4}>
          <Button variant="success" className="mb-3" onClick={handlePaymentsByStudentAndDateRangeIndex}>
            Payments by Student and Date Range
          </Button>
        </Col>
        <Col md={4}>
          <Button variant="info" className="mb-3" onClick={handleStudentsByRoomIndex}>
            Students by Room
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Indexing;
