package com.example.backendpfa.Repository;

import com.example.backendpfa.Entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

    int countByUtilisateurIdUserAndPaidFalse(Long userId);

    int countByUtilisateurIdUser(Long userId);

    List<QuizAttempt> findByUtilisateurIdUserOrderByCreatedAtDesc(Long userId);

    Optional<QuizAttempt> findTopByUtilisateurIdUserOrderByCreatedAtDesc(Long userId);

    int countByUtilisateurIdUserAndPaidTrue(Long userId);
}