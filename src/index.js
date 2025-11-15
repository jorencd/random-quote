// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // Use the new React 18 root API
import './index.css';
import App from './App';

// Create a root and render the app using the new React 18 method
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
