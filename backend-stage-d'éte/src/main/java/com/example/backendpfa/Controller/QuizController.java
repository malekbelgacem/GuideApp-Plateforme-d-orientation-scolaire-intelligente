package com.example.backendpfa.Controller;
import com.example.backendpfa.Entity.QuizAttempt;
import com.example.backendpfa.Services.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/quiz")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PostMapping("/submit")
    public ResponseEntity<?> submitQuiz(
            Principal principal,
            @RequestParam String mbtiType
    ) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        QuizAttempt attempt =
                quizService.submitQuiz(principal.getName(), mbtiType);

        return ResponseEntity.status(HttpStatus.CREATED).body(attempt);
    }

    @GetMapping("/attempts")
    public ResponseEntity<Map<String, Integer>> getAttempts(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        int count = quizService.getFreeAttemptsCount(principal.getName());
        return ResponseEntity.ok(Map.of("freeAttempts", count));
    }
    @GetMapping("/mbti/{userId}")
    public ResponseEntity<Map<String, String>> getLastMbtiByUser(
            @PathVariable Long userId
    ) {
        String mbti = quizService.getLastMbtiTypeByUserId(userId);

        return ResponseEntity.ok(
                Map.of("mbtiType", mbti != null ? mbti : "—")
        );
    }


}
