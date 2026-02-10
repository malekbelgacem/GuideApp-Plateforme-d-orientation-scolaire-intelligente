// src/adminspace/EspaceAdmin.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./EspaceAdmin.css";

const EspaceAdmin = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [mbtiMap, setMbtiMap] = useState({}); // userId → string (type MBTI ou "—")
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Charger les utilisateurs
      const usersRes = await fetch("http://localhost:8080/api/utilisateurs/all");
      if (!usersRes.ok) throw new Error(`Erreur users: ${usersRes.status}`);
      const usersData = await usersRes.json();
      console.log("Utilisateurs chargés :", usersData.length, "entrées");
      setUsers(usersData);

      // 2. Charger les MBTI en parallèle
      const mbtiPromises = usersData.map(async (user) => {
        const userId = user.idUser; // ← important : on prend idUser
        try {
          const mbtiRes = await fetch(`http://localhost:8080/api/quiz/mbti/${userId}`);
          if (!mbtiRes.ok) {
            console.warn(`Erreur MBTI pour ${userId}: ${mbtiRes.status}`);
            return [userId, "—"];
          }
          const data = await mbtiRes.json();
          console.log(`MBTI pour user ${userId} :`, data.mbtiType);
          return [userId, data.mbtiType || "—"];
        } catch (err) {
          console.error(`Échec fetch MBTI user ${userId}:`, err);
          return [userId, "—"];
        }
      });

      const results = await Promise.all(mbtiPromises);
      const newMap = Object.fromEntries(results);
      console.log("Carte MBTI finale :", newMap);
      setMbtiMap(newMap);

    } catch (err) {
      console.error("Erreur globale chargement :", err);
      setError("Impossible de charger les données. Vérifiez le backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (idUser) => {
    if (!window.confirm(`Supprimer l'utilisateur ${idUser} ?`)) return;

    try {
      const res = await fetch(`http://localhost:8080/api/utilisateurs/supprimer/${idUser}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Utilisateur supprimé");
        loadData(); // refresh
      } else {
        alert("Échec suppression");
      }
    } catch (err) {
      alert("Erreur serveur");
    }
  };

  if (loading) {
    return <div className="text-center p-10 text-xl">Chargement des données...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-600">{error}</div>;
  }

  return (
    <div className="espace-admin-container">
      <div className="espace-admin-wrapper">
        <div className="espace-admin-header">
          <h1 className="espace-admin-title">Espace Administrateur</h1>
          <button
            onClick={() => navigate("/admin/utilisateurs/ajouter")}
            className="btn-add-user"
          >
            + Ajouter un utilisateur
          </button>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nom complet</th>
                <th>Date de naissance</th>
                <th>Niveau</th>
                <th>Type MBTI</th>
                <th>Email</th>
                <th>Rôle</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">
                    Aucun utilisateur trouvé
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const mbti = mbtiMap[user.idUser] || "—";
                  return (
                    <tr key={user.idUser}>
                      <td className="font-medium">
                        {(user.nom || "") + " " + (user.prenom || "") || "—"}
                      </td>

                      <td>
                        {user.dateNaissance
                          ? new Date(user.dateNaissance).toLocaleDateString("fr-FR")
                          : "—"}
                      </td>

                      <td>
                        <span className="badge-niveau">
                          {user.niveau || "—"}
                        </span>
                      </td>

                      <td className="font-semibold">
                        {mbti === "—" ? (
                          <span className="text-gray-500">—</span>
                        ) : (
                          <span className="text-indigo-700">{mbti}</span>
                        )}
                      </td>

                      <td>{user.email || "—"}</td>

                      <td>
                        <span
                          className={
                            user.role === "ADMIN"
                              ? "badge-role-admin"
                              : "badge-role-user"
                          }
                        >
                          {user.role || "USER"}
                        </span>
                      </td>

                      <td className="text-center">
                        <div className="action-buttons">
                          <button
                            onClick={() =>
                              navigate(`/admin/utilisateurs/modifier/${user.idUser}`)
                            }
                            className="btn-modifier"
                          >
                            Modifier
                          </button>
                          <button
                            onClick={() => handleDelete(user.idUser)}
                            className="btn-supprimer"
                          >
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EspaceAdmin;