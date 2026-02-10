package com.example.backendpfa.Services;
import com.example.backendpfa.Entity.QuizAttempt;
import com.example.backendpfa.Entity.Utilisateur;
import com.example.backendpfa.Exception.PaymentRequiredException;
import com.example.backendpfa.Repository.QuizAttemptRepository;
import com.example.backendpfa.Repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizAttemptRepository quizAttemptRepository;
    private final UtilisateurRepository utilisateurRepository;

    private static final int MAX_TENTATIVES_GRATUITES = 3;

    @Transactional
    public QuizAttempt submitQuiz(String email, String mbtiType) {

        Utilisateur utilisateur = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        int freeAttempts =
                quizAttemptRepository.countByUtilisateurIdUserAndPaidFalse(utilisateur.getIdUser());

        if (freeAttempts >= MAX_TENTATIVES_GRATUITES) {
            throw new PaymentRequiredException(
                    "Limite de 3 tentatives gratuites atteinte. Paiement requis."
            );
        }

        QuizAttempt attempt = new QuizAttempt();
        attempt.setUtilisateur(utilisateur);
        attempt.setMbtiType(mbtiType.toUpperCase());
        attempt.setAttemptNumber(freeAttempts + 1);
        attempt.setPaid(false);

        return quizAttemptRepository.save(attempt);
    }

    @Transactional(readOnly = true)
    public int getFreeAttemptsCount(String email) {
        Utilisateur user = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return quizAttemptRepository.countByUtilisateurIdUserAndPaidFalse(user.getIdUser());
    }
    @Transactional(readOnly = true)
    public int getScoreByUserId(Long userId) {
        return quizAttemptRepository.countByUtilisateurIdUser(userId);
    }@Transactional(readOnly = true)
    public String getLastMbtiTypeByUserId(Long userId) {

        return quizAttemptRepository
                .findTopByUtilisateurIdUserOrderByCreatedAtDesc(userId)
                .map(QuizAttempt::getMbtiType)
                .orElse(null);
    }


}
