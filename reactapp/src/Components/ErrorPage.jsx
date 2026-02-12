import React from 'react';
import './ErrorPage.css';

const ErrorPage = () => {
  return (
    <div className="error-page-container">
      {/* <img src={alertImage} alt="Alert" className="error-page-image" /> */}
      <p className="error-page-message">Oops! Something Went Wrong</p>
      <p className="error-page-message">Please try again later.</p>
    </div>
  );
};

export default ErrorPage;