import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import MainPage from './pages/MainPage';
import Footer from './components/Footer';
import React from 'react';
import CoursPage from './pages/CoursPage';
import LiensPage from './pages/LiensPage';
import LogicielPage from './pages/LogicielPage';

/**
 * 
 * @returns Le composant principal de l'application qui gère la navigation entre les différentes pages.
 */
function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen bg-gray-50 p-6">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/ressources/cours" element={<CoursPage />} />
          <Route path="/ressources/liens" element={<LiensPage />} />
          <Route path="/ressources/logiciels" element={<LogicielPage />} />


        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
