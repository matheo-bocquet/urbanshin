package com.urbanshin.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String password = "password123";
        String hash = "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy";

        // Générer un nouveau hash
        String newHash = encoder.encode(password);
        System.out.println("Nouveau hash pour 'password123': " + newHash);

        // Vérifier le hash existant
        boolean matches = encoder.matches(password, hash);
        System.out.println("Le hash existant correspond à 'password123': " + matches);

        // Vérifier le nouveau hash
        boolean newMatches = encoder.matches(password, newHash);
        System.out.println("Le nouveau hash correspond à 'password123': " + newMatches);
    }
}
