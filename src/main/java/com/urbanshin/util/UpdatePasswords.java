package com.urbanshin.util;

import com.urbanshin.model.Utilisateur;
import com.urbanshin.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@Profile("update-passwords")
@RequiredArgsConstructor
public class UpdatePasswords implements CommandLineRunner {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        System.out.println("=== Mise à jour des mots de passe ===");

        String newPassword = "password123";
        String newHash = passwordEncoder.encode(newPassword);

        // Mettre à jour tous les utilisateurs
        for (Utilisateur user : utilisateurRepository.findAll()) {
            user.setMotDePasse(newHash);
            utilisateurRepository.save(user);
            System.out.println("Mot de passe mis à jour pour: " + user.getEmail());
        }

        System.out.println("=== Mise à jour terminée ===");
        System.exit(0);
    }
}
