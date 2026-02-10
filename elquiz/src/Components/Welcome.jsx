import React from 'react';
import { Link } from 'react-router-dom';
import '../Components/Auth/Auth.css';
import logo from '../assets/Logo GuideApp.png';

function Welcome() {
  return (
    <div className="auth-container">
      <img src={logo} alt="Logo GuideApp" className="auth-logo" />

      <h2>Bienvenue sur le Test de Personnalité MBTI</h2>

      <p>
        Le <strong>MBTI (Myers-Briggs Type Indicator)</strong> est un test psychologique reconnu mondialement,
        qui identifie votre type de personnalité parmi <strong>16 profils différents</strong>.
      </p>

      <p>
        À travers une série de questions simples sur vos préférences et comportements, 
        vous découvrirez si vous êtes :
      </p>
      <ul className="mbti-list">
        <li>Extraverti ou Introverti</li>
        <li>Intuitif ou Réaliste</li>
        <li>Logique ou Sensible</li>
        <li>Organisé ou Spontané</li>
      </ul>

      <p>
        Connaître votre personnalité peut vous aider à mieux <strong>vous orienter dans vos études</strong>, 
        à faire les <strong>bons choix de carrière</strong> et à améliorer votre <strong>communication avec les autres</strong>.
      </p>

      <p>
        Prêt à en savoir plus sur vous-même ? Cliquez ci-dessous pour commencer !
      </p>

      <Link to="/quiz">
        <button className="start-btn">Passer le Test MBTI</button>
      </Link>
    </div>
  );
}

export default Welcome;
