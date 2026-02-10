import React, { useState } from 'react';
import logo from '../../assets/Logo GuideApp.png';
import { Link } from 'react-router-dom';
import './Auth.css';

function SignUp() {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    niveau: '',
    dateNaissance: '',
    role: 'USER',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Préparation des données exactement comme attendues par l'entité Utilisateur
    const dataToSend = {
      nom: form.nom?.trim() || '',
      prenom: form.prenom?.trim() || '',
      email: form.email?.trim() || '',
      motDePasse: form.password || '',
      niveau: form.niveau?.trim() || '',
      dateNaissance: form.dateNaissance || null, // null si vide → backend gérera
      role: 'USER', // forcé pour l'instant
    };

    // Validation minimale côté client
    if (!dataToSend.nom || !dataToSend.prenom) {
      setError('Le nom et le prénom sont obligatoires');
      setLoading(false);
      return;
    }
    if (!dataToSend.email || !dataToSend.email.includes('@')) {
      setError('Veuillez entrer un email valide');
      setLoading(false);
      return;
    }
    if (!dataToSend.motDePasse || dataToSend.motDePasse.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/utilisateurs/ajouter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch {
        responseData = { message: await response.text() };
      }

      if (!response.ok) {
        throw new Error(
          responseData.message ||
          'Erreur lors de l\'inscription. Vérifiez vos informations.'
        );
      }

      console.log('Inscription réussie :', responseData);
      setSuccess('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      
      // Reset du formulaire
      setForm({
        nom: '',
        prenom: '',
        email: '',
        password: '',
        niveau: '',
        dateNaissance: '',
        role: 'USER',
      });

    } catch (err) {
      console.error('Erreur inscription :', err);
      setError(err.message || 'Une erreur est survenue. Réessayez plus tard.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <img src={logo} alt="logo" className="auth-logo" />
      <h2>Créer un compte</h2>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={form.nom}
          onChange={handleChange}
          required
          autoComplete="family-name"
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={form.prenom}
          onChange={handleChange}
          required
          autoComplete="given-name"
        />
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
          autoComplete="new-password"
        />
        <input
          type="text"
          name="niveau"
          placeholder="Niveau (ex: 2 -ème Science)"
          value={form.niveau}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dateNaissance"
          value={form.dateNaissance || ''}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Inscription en cours...' : 'S\'inscrire'}
        </button>
      </form>

      <p className="auth-link">
        Vous avez déjà un compte ? <Link to="/">Se connecter</Link>
      </p>
    </div>
  );
}

export default SignUp;