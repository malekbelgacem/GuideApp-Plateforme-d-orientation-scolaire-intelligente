import React, { useState } from 'react';
import logo from '../../assets/Logo GuideApp.png';
import { Link, useNavigate } from 'react-router-dom'; // Ajout de useNavigate
import './Auth.css';

function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // Initialisation de useNavigate

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Créer un objet pour l'API, avec motDePasse au lieu de password
    const dataToSend = {
      email: form.email,
      motDePasse: form.password,
    };

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = { message: await response.text() }; // Gérer les réponses texte brut
      }

      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue lors de la connexion.');
      }

      // Stocker le token si présent
      if (data.token) {
        localStorage.setItem('token', data.token);
      }

      console.log('Connexion réussie :', data);
      setSuccess('Connexion réussie ! Redirection en cours...');
      setForm({
        email: '',
        password: '',
      });

      // Rediriger vers /welcome après 2 secondes
      setTimeout(() => navigate('/welcome'), 2000);
    } catch (err) {
      console.error('Erreur lors de la connexion :', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <img src={logo} alt="logo" className="auth-logo" />
      <h2>Connexion</h2>
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Connexion en cours...' : 'Se connecter'}
        </button>
      </form>
      <p className="auth-link">
        Vous n'avez pas de compte ? <Link to="/signup">S'inscrire</Link>
      </p>
    </div>
  );
}

export default Login;