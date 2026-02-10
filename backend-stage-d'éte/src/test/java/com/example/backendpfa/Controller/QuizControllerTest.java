package com.example.backendpfa.Controller;

import com.example.backendpfa.Entity.QuizAttempt;
import com.example.backendpfa.Entity.Utilisateur;
import com.example.backendpfa.Repository.QuizAttemptRepository;
import com.example.backendpfa.Repository.UtilisateurRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
public class QuizControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private QuizAttemptRepository quizAttemptRepository;

    private Utilisateur testUser;

    @BeforeEach
    public void setup() {
        // Create a test user
        testUser = new Utilisateur();
        testUser.setEmail("test@example.com");
        testUser.setNom("Test");
        testUser.setPrenom("User");
        testUser.setRole("USER"); 
        testUser = utilisateurRepository.save(testUser);
    }

    @Test
    @WithMockUser(username = "test@example.com", roles = "USER")
    public void testSubmitQuiz_Success() throws Exception {
        // Submit a quiz result
        mockMvc.perform(post("/api/quiz/submit")
                .param("mbtiType", "INFJ")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status.isCreated());

        // Verify it is saved in the database
        assertEquals(1, quizAttemptRepository.count(), "Should have 1 quiz attempt recorded");
        
        QuizAttempt savedAttempt = quizAttemptRepository.findAll().get(0);
        assertEquals("INFJ", savedAttempt.getMbtiType());
        assertEquals(testUser.getIdUser(), savedAttempt.getUtilisateur().getIdUser());
        assertEquals(1, savedAttempt.getAttemptNumber());
    }

    @Test
    @WithMockUser(username = "test@example.com", roles = "USER")
    public void testSubmitQuiz_CountIncrements() throws Exception {
        // 1st attempt
        mockMvc.perform(post("/api/quiz/submit")
                .param("mbtiType", "INFP"))
                .andExpect(status.isCreated());

        // 2nd attempt
        mockMvc.perform(post("/api/quiz/submit")
                .param("mbtiType", "ENFP"))
                .andExpect(status.isCreated());

        // Verify count
        assertEquals(2, quizAttemptRepository.countByUtilisateurIdUserAndPaidFalse(testUser.getIdUser()));
    }

    @Test
    public void testSubmitQuiz_WithStringPrincipal_SimulatingJwtFilter() throws Exception {
        // JwtAuthFilter sets a UsernamePasswordAuthenticationToken with String principal (email), NOT UserDetails
        // This test manually sets the SecurityContext to match that behavior.
        
        org.springframework.security.core.Authentication auth = 
            new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                "test@example.com", 
                null, 
                java.util.Collections.singletonList(new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_USER"))
            );
        org.springframework.security.core.context.SecurityContextHolder.getContext().setAuthentication(auth);

        mockMvc.perform(post("/api/quiz/submit")
                .param("mbtiType", "INTJ")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status.isCreated());
                
        // Check if saved
        assertEquals(3, quizAttemptRepository.countByUtilisateurIdUserAndPaidFalse(testUser.getIdUser()));
    }
}
