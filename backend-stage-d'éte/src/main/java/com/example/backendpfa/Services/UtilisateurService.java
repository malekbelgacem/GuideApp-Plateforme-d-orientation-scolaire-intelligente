package com.example.backendpfa.Service;

import com.example.backendpfa.Entity.Utilisateur;
import com.example.backendpfa.Repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UtilisateurService {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private PasswordEncoder passwordEncoder; // Ajouter PasswordEncoder

    public Utilisateur ajouterUtilisateur(Utilisateur utilisateur) {
        // Crypter le mot de passe avant de sauvegarder
        String motDePasseCrypte = passwordEncoder.encode(utilisateur.getMotDePasse());
        utilisateur.setMotDePasse(motDePasseCrypte);

        return utilisateurRepository.save(utilisateur);
    }

    public Utilisateur modifierUtilisateur(Long idUser, Utilisateur utilisateurDetails) {
        Optional<Utilisateur> optionalUtilisateur = utilisateurRepository.findById(idUser);

        if (optionalUtilisateur.isPresent()) {
            Utilisateur utilisateur = optionalUtilisateur.get();
            utilisateur.setNom(utilisateurDetails.getNom());
            utilisateur.setPrenom(utilisateurDetails.getPrenom());
            utilisateur.setEmail(utilisateurDetails.getEmail());
            utilisateur.setNiveau(utilisateurDetails.getNiveau());
            utilisateur.setDateNaissance(utilisateurDetails.getDateNaissance());

            // Vérifier si le mot de passe a été modifié
            if (utilisateurDetails.getMotDePasse() != null && !utilisateurDetails.getMotDePasse().isEmpty()) {
                String motDePasseCrypte = passwordEncoder.encode(utilisateurDetails.getMotDePasse());
                utilisateur.setMotDePasse(motDePasseCrypte);
            }

            utilisateur.setRole(utilisateurDetails.getRole());

            return utilisateurRepository.save(utilisateur);
        } else {
            throw new RuntimeException("Utilisateur non trouvé avec id " + idUser);
        }
    }

    public void supprimerUtilisateur(Long idUser) {
        utilisateurRepository.deleteById(idUser);
    }

    public List<Utilisateur> getAllUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    public Utilisateur getUtilisateurById(Long idUser) {
        return utilisateurRepository.findById(idUser)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé avec id " + idUser));
    }
}
