package com.example.backendpfa.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.crypto.SecretKey;
import java.io.IOException;
import java.util.Collections;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Value("${jwt.secret}")
    private String jwtSecret;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(Decoders.BASE64.decode(jwtSecret));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String method = request.getMethod();
        String servletPath = request.getServletPath();
        String requestURI = request.getRequestURI();

        // Debug logging (utile pour comprendre ce qui se passe)
        System.out.println("========================================");
        System.out.println("🔍 JWT Filter - Method: " + method);
        System.out.println("🔍 JWT Filter - ServletPath: " + servletPath);
        System.out.println("🔍 JWT Filter - RequestURI: " + requestURI);
        System.out.println("========================================");

        // Toujours laisser passer les requêtes OPTIONS (CORS preflight)
        if ("OPTIONS".equalsIgnoreCase(method)) {
            System.out.println("✅ OPTIONS request - allowing through");
            filterChain.doFilter(request, response);
            return;
        }

        // Chemins publics (sans besoin de JWT)
        // IMPORTANT : on ajoute maintenant /api/quiz/mbti/
        boolean isPublicPath = (servletPath != null && (
                servletPath.startsWith("/api/auth/") ||
                        servletPath.startsWith("/api/utilisateurs/") ||
                        servletPath.startsWith("/api/quiz/mbti/")
        )) ||
                (requestURI != null && (
                        requestURI.startsWith("/api/auth/") ||
                                requestURI.startsWith("/api/utilisateurs/") ||
                                requestURI.startsWith("/api/quiz/mbti/")
                ));

        if (isPublicPath) {
            System.out.println("✅ PUBLIC PATH DETECTED: " + (servletPath != null ? servletPath : requestURI));
            System.out.println(" Allowing request without JWT validation");
            // Nettoyage du contexte de sécurité (très important)
            SecurityContextHolder.clearContext();
            filterChain.doFilter(request, response);
            return;
        }

        System.out.println("🔒 PROTECTED PATH - Validating JWT");

        // Pour les chemins protégés : extraction et validation du JWT
        String jwt = extractJwtFromRequest(request);

        if (jwt == null || jwt.trim().isEmpty()) {
            System.out.println("⚠️ No JWT token found for protected path");
            SecurityContextHolder.clearContext();
            // On laisse Spring Security gérer le 401/403
            filterChain.doFilter(request, response);
            return;
        }

        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(jwt)
                    .getBody();

            String email = claims.getSubject();
            String role = claims.get("role", String.class);

            if (role == null) {
                throw new Exception("Role claim is missing in JWT");
            }

            List<GrantedAuthority> authorities = Collections.singletonList(
                    new SimpleGrantedAuthority("ROLE_" + role)
            );

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(email, null, authorities);

            SecurityContextHolder.getContext().setAuthentication(authentication);

            System.out.println("✅ JWT Valid - Authenticated: " + email + " | Role: ROLE_" + role);

        } catch (Exception e) {
            System.err.println("❌ JWT Validation Failed: " + e.getMessage());
            e.printStackTrace();
            SecurityContextHolder.clearContext();
            // On laisse Spring Security gérer l'erreur
            filterChain.doFilter(request, response);
            return;
        }

        filterChain.doFilter(request, response);
    }

    private String extractJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7).trim();
        }
        return null;
    }
}