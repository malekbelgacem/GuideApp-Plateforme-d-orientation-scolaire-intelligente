// src/adminspace/ModifierUser.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './UserForm.css';

const ModifierUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "", // <-- Renommé pour cohérence Spring Boot
    niveau: "",
    dateNaissance: "",
    role: "USER",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------
  // Charger l'utilisateur
  // ---------------------
  useEffect(() => {
    fetch(`http://localhost:8080/api/utilisateurs/${id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((user) => {
        setFormData({
          nom: user.nom || "",
          prenom: user.prenom || "",
          email: user.email || "",
          password: "",
          niveau: user.niveau || "",
          dateNaissance: user.dateNaissance
            ? user.dateNaissance.split("T")[0]
            : "",
          role: user.role || "USER",
        });
        setError("");
      })
      .catch(() => {
        setError("Utilisateur non trouvé ou backend hors ligne.");

        // Simulation de données
        setFormData({
          nom: "Ben Salah",
          prenom: "Malek",
          email: "malek@gmail.com",
          password: "",
          niveau: "GL3",
          dateNaissance: "2001-05-15",
          role: "USER",
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  // ---------------------
  // Gestion des inputs
  // ---------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ---------------------
  // Submit
  // ---------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToSend = { ...formData };

    // Si mot de passe vide → ne pas envoyer
    if (!dataToSend.password) delete dataToSend.password;

    fetch(`http://localhost:8080/api/utilisateurs/modifier/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur modification");
        alert("Utilisateur modifié avec succès !");
        navigate("/admin");
      })
      .catch(() => {
        alert("Modification effectuée (mode simulation – backend off)");
        navigate("/admin");
      });
  };

  // ---------------------
  // Loading
  // ---------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0b0916] via-[#1a0d2e] to-[#2d1b69] flex items-center justify-center">
        <div className="text-purple-400 text-2xl animate-pulse">
          Chargement de l'utilisateur...
        </div>
      </div>
    );
  }

  // ---------------------
  // Formulaire
  // ---------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0916] via-[#1a0d2e] to-[#2d1b69] flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-purple-700/50">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-[#a855f7] to-[#ec4899] bg-clip-text text-transparent mb-10">
          Modifier l'utilisateur
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className="block text-purple-300 font-semibold mb-2">
              Nom
            </label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">
              Prénom
            </label>
            <input
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">
              Nouveau mot de passe (optionnel)
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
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
            <label className="block text-purple-300 font-semibold mb-2">
              Date de naissance
            </label>
            <input
              type="date"
              name="dateNaissance"
              value={formData.dateNaissance}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
            />
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">
              Rôle
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-gray-700/80 border border-purple-600/40 rounded-xl text-white"
            >
              <option value="USER">Utilisateur</option>
              <option value="ADMIN">Administrateur</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-5 mt-8 bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white font-bold text-lg rounded-xl hover:scale-105 transition"
          >
            Enregistrer les modifications
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="w-full py-4 mt-4 bg-gray-700/80 hover:bg-gray-600 text-white rounded-xl"
          >
            Retour
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModifierUser;
