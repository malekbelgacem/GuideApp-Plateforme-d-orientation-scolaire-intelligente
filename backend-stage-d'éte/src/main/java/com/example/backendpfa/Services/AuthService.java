package com.example.backendpfa.Services;


import com.example.backendpfa.Entity.LoginRequest;
import com.example.backendpfa.Entity.RegisterRequest;
import com.example.backendpfa.Entity.Utilisateur;
import com.example.backendpfa.Repository.UtilisateurRepository;
import com.example.backendpfa.config.JwtResponse;
import com.example.backendpfa.config.JwtUtil;

import com.example.backendpfa.Entity.Role;


import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtils;

    public JwtResponse register(RegisterRequest request) {
        Utilisateur utilisateur = new Utilisateur();  // Now you can instantiate directly
        utilisateur.setNom(request.getNom());
        utilisateur.setPrenom(request.getPrenom());
        utilisateur.setEmail(request.getEmail());

        utilisateur.setMotDePasse(passwordEncoder.encode(request.getPassword()));
        utilisateur.setNiveau(request.getNiveau()); // Nouveau champ
        utilisateur.setDateNaissance(request.getDateNaissance());

        utilisateur.setRole(Role.valueOf(request.getRole()));
        utilisateurRepository.save(utilisateur);
        String jwt = jwtUtils.generateToken(utilisateur.getEmail(), utilisateur.getRole().name());
        return new JwtResponse(jwt);
    }
    public JwtResponse login(LoginRequest request) {
        Utilisateur utilisateur = utilisateurRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        if (!passwordEncoder.matches(request.getMotDePasse(), utilisateur.getMotDePasse())) {
            throw new RuntimeException("Mot de passe incorrect");
        }

        String jwt = jwtUtils.generateToken(utilisateur.getEmail(), utilisateur.getRole().name());
        return new JwtResponse(jwt);
    }
}