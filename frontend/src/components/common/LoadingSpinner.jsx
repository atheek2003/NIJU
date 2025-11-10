import './LoadingSpinner.css';

/**
 * LoadingSpinner Component
 * Displays a loading animation during async operations
 */
const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
