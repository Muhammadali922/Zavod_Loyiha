import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DataCreate from "./pages/DataCreate";
import DataUpdate from "./pages/DataUpdate";

function App() {
  return (
    <Router>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        {/* Page content */}
        <div style={{ flex: 1, background: "#f2f5f9", padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Ma'lumot qo'shish */}
            <Route path="/data/create" element={<DataCreate />} />
            
            {/* Tahrirlash */}
            <Route path="/data/update/:id" element={<DataUpdate />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
