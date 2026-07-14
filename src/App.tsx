import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Today } from './pages/Today';
import { Deals } from './pages/Deals';
import { Rental } from './pages/Rental';
import { Comms } from './pages/Comms';
import { MobileCompanion } from './pages/MobileCompanion';
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Today />} />
          <Route path="deals" element={<Deals />} />
          <Route path="rental" element={<Rental />} />
          <Route path="comms" element={<Comms />} />
        </Route>
        <Route path="/mobile" element={<MobileCompanion />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>);

}