// src/components/LoadingSpinner.jsx
export default function LoadingSpinner({ fullScreen = false }) {
  return (
    <div className={`loading-overlay ${fullScreen ? 'full' : ''}`}>
      <div className="spinner">
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </div>
  );
}