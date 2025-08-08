import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from './LandingPage.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import LoginScreen from './pages/loginscreen.jsx'
import AuthPages from './pages/signup.jsx';
import PricesServicesPage from './pages/services.jsx';

import './App.css'

function App() {

  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/loginscreen" element={<LoginScreen />} />
        <Route path="/signup" element={<AuthPages />} />
        <Route path="/services" element={<PricesServicesPage />} />
        
        <Route path="/react" element={<img src={reactLogo} className="logo react" alt="React logo" />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App
