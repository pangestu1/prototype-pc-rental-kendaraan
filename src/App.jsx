import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Cars from './pages/Cars';
import Motorcycles from './pages/Motorcycles';
import About from './pages/About';
import Contact from './pages/Contact';
import VehicleDetail from './pages/VehicleDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="cars" element={<Cars />} />
          <Route path="motorcycles" element={<Motorcycles />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="vehicle/:id" element={<VehicleDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
