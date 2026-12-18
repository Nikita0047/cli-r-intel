import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import Dashboard from "./Pages/Dash-demo";
import CategoryDetails from "./Pages/Category-dash";
import Login from "./Pages/login-d";
import Contact from "./Pages/contact"; 
import Comparison from "./Pages/Comparision_d"; 
import ExpertSummaries from './Pages/ExpertSum'; 
import MyCRI from './Pages/My_CRI';// Import the Comparison component
import './index.css'

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/category/:categoryName" element={<ProtectedRoute><CategoryDetails /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} /> 
        {/* Cross-Country Comparison (CCT) */}
        <Route 
          path="/comparison" 
          element={
            <ProtectedRoute>
              <Comparison />
            </ProtectedRoute>
          } 
        />{/* <-- ADD THIS */}
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/expert-summaries" element={
  <ProtectedRoute><ExpertSummaries /></ProtectedRoute>
} />
<Route path="/my-cri" element={<ProtectedRoute><MyCRI /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)