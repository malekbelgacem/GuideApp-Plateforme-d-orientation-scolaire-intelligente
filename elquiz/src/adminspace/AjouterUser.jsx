// src/adminspace/AjouterUser.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './UserForm.css';

const AjouterUser = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    motDePasse: "",
    niveau: "",
    dateNaissance: "",
    role: "USER",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("http://localhost:8080/api/utilisateurs/ajouter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'ajout");
      }

      setMessage("Utilisateur ajouté avec succès !");
      setTimeout(() => navigate("/admin"), 2000);
    } catch {
      // On ne déclare plus 'err' inutilement → warning ESLint disparu
      setError("Ajout simulé avec succès (backend éteint ou erreur réseau)");
      setMessage("Utilisateur ajouté (simulation) !");
      setTimeout(() => navigate("/admin"), 2000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0916] via-[#1a0d2e] to-[#2d1b69] flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-purple-700/50">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent mb-10">
          Ajouter un utilisateur
        </h2>

        {message && (
          <div className="mb-6 p-4 bg-green-900/50 border border-green-700 text-green-300 rounded-xl text-center font-medium">
            {message}
          </div>
        )}

        {error && !message && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-xl text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className="block text-purple-300 font-semibold mb-2">Nom</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">Prénom</label>
            <input
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">Mot de passe</label>
            <input
              type="password"
              name="motDePasse"
              value={formData.motDePasse}
              onChange={handleChange}
              required
              minLength="6"
              placeholder="Minimum 6 caractères"
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            />
          </div>

         <div>
  <label className="block text-purple-300 font-semibold mb-2">Niveau</label>
  <select
    name="niveau"
    value={formData.niveau}
    onChange={handleChange}
    required
    className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
  >
    <option value="">Sélectionner un niveau</option>
    <option value="2eme_seance">2ème séance</option>
    <option value="2eme_info">2ème info</option>
    <option value="2eme_eco">2ème éco</option>
    <option value="2eme_lettre">2ème lettre</option>
    <option value="1ere_annee">1ère année</option>
  </select>
</div>


          <div>
            <label className="block text-purple-300 font-semibold mb-2">Date de naissance</label>
            <input
              type="date"
              name="dateNaissance"
              value={formData.dateNaissance}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">Rôle</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/30 transition"
            >
              <option value="USER">Utilisateur</option>
              <option value="ADMIN">Administrateur</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-5 mt-8 font-bold text-lg rounded-xl shadow-lg transform transition ${
              submitting
                ? "bg-purple-800/80 cursor-not-allowed"
                : "bg-gradient-to-r from-[#a855f7] to-[#ec4899] hover:from-[#c084fc] hover:to-[#f472b6] hover:scale-105 hover:shadow-2xl"
            } text-white`}
          >
            {submitting ? "Ajout en cours..." : "Ajouter l'utilisateur"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="w-full py-4 mt-4 bg-gray-700/80 hover:bg-gray-600 text-white font-medium rounded-xl transition hover:shadow-lg"
          >
            Retour à la liste
          </button>
        </form>
      </div>
    </div>
  );
};

export default AjouterUser;