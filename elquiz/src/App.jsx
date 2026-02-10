// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages publiques
import Login from './Components/Auth/Login';
import SignUp from './Components/Auth/SignUp';
import Quiz from './Components/Quiz/Quiz';
import Welcome from './Components/Welcome';
import ChatBot from './ChatBoat/ChatBot'; // Vérifie l'orthographe du dossier si besoin

// Pages Admin (dans adminspace)
import EspaceAdmin from './adminspace/EspaceAdmin';
import AjouterUser from './adminspace/AjouterUser';
import ModifierUser from './adminspace/ModifierUser';

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/chatbot" element={<ChatBot />} />

        {/* Routes Admin – tout sous /admin pour une structure claire */}
        <Route path="/admin" element={<EspaceAdmin />} />
        
        {/* Recommandé : chemins logiques et propres */}
        <Route path="/admin/utilisateurs/ajouter" element={<AjouterUser />} />
        <Route path="/admin/utilisateurs/modifier/:id" element={<ModifierUser />} />

        {/* Optionnel : raccourcis si tu veux les garder (redondants mais fonctionnels) */}
        <Route path="/ajouteruser" element={<AjouterUser />} />
        <Route path="/modifieruser/:id" element={<ModifierUser />} />
      </Routes>
    </Router>
  );
}

export default App;