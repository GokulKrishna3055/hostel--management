import React from "react";
import { Link } from "react-router-dom";

const MainView = () => {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Hostel Management Views</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Student Room View</h5>
              <p className="card-text">View student details along with their room information.</p>
              <Link to="/api/views/student-room" className="btn btn-primary">
                Go to View
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Leave Requests</h5>
              <p className="card-text">View students with leave requests.</p>
              <Link to="/api/views/leave-requests" className="btn btn-danger">
                Go to View
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Attendance Summary</h5>
              <p className="card-text">View attendance summaries for all students.</p>
              <Link to="/api/views/attendance-summary" className="btn btn-success">
                Go to View
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainView;
