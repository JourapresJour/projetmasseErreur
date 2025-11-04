import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './components/LoginPage/LoginPage';
import RegisterPage from './components/components/RegisterPage/RegisterPage';
import './App.css'; 

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Route par défaut (Page d'accueil/recherche future) */}
        <Route path="/" element={<h1>Welcome to GiftLink App!</h1>} /> 
        
        {/* Routes d'authentification */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  );
}

export default App;
