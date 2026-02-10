package com.example.backendpfa.Entity;



import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Utilisateur utilisateur;

    @OneToOne
    private QuizAttempt quizAttempt;

    private double amount;

    private String status; // SUCCESS / FAILED

    private LocalDateTime createdAt = LocalDateTime.now();

    // getters & setters
}
