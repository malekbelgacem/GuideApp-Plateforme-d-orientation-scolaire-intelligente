package com.example.backendpfa.Entity;

import lombok.Data;
import java.time.LocalDate;

@Data
public class RegisterRequest {
    private String nom;
    private String prenom;
    private String email;
    private String password;
    private String niveau;
    private LocalDate dateNaissance; // Format: "YYYY-MM-DD"
    private String role;
}
