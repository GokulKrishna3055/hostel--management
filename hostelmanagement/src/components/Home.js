import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate instead of useHistory

const HomePage = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook

  // Function to handle the Admin button click
  const handleAdminLogin = () => {
    navigate('/admin-login');  // Navigate to the Admin Login page
  };

  // Function to handle the User button click
  const handleUserLogin = () => {
    navigate('/user-login');   // Navigate to the User Login page
  };

  // Function to handle the Views button click
  const handleViews = () => {
    navigate('/views');  // Navigate to the Views page
  };

  // Function to handle the Indexing button click
  const handleIndexing = () => {
    navigate('/indexing');  // Navigate to the Indexing page (where records are indexed)
  };

  return (
    <div 
      className="whole" 
      style={{
        backgroundImage: 'url()', // replace with your image URL
        backgroundSize: 'cover', // ensures the image covers the whole body
        backgroundPosition: 'center', // centers the image
        height: '100vh', // ensures the body covers full viewport height
        color: 'white', // sets the text color to white for visibility
        display: 'flex', // makes it easier to center content
        justifyContent: 'center', // centers content horizontally
        alignItems: 'center'
      }}
    >
      <div className="container">
        <h1 className="my-5" style={{color:'black'}}>Welcome to the Hostel Management System</h1>
        <div className="row justify-content-center">
          <div className="col-md-4">
            <button 
              className="btn btn-secondary btn-lg btn-block mb-3"
              onClick={handleAdminLogin}
            >
              Admin Login
            </button>
          </div>
          <div className="col-md-4">
            <button 
              className="btn btn-secondary btn-lg btn-block mb-3"
              onClick={handleUserLogin}
            >
              User Login
            </button>
          </div>
          <div className="col-md-4">
            <button 
              className="btn btn-secondary btn-lg btn-secondary mb-3"
              onClick={handleViews}
            >
              Go to Views
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default HomePage;
