package com.urbanshin.controller;

import com.urbanshin.model.Taille;
import com.urbanshin.service.TailleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tailles")
@RequiredArgsConstructor
public class TailleController {

    private final TailleService tailleService;

    @GetMapping
    public ResponseEntity<List<Taille>> getAllTailles() {
        return ResponseEntity.ok(tailleService.getAllTailles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Taille> getTailleById(@PathVariable Long id) {
        return tailleService.getTailleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Taille> createTaille(@Valid @RequestBody Taille taille) {
        try {
            Taille nouvelleTaille = tailleService.createTaille(taille);
            return ResponseEntity.status(HttpStatus.CREATED).body(nouvelleTaille);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Taille> updateTaille(
            @PathVariable Long id,
            @Valid @RequestBody Taille taille) {
        try {
            Taille tailleMiseAJour = tailleService.updateTaille(id, taille);
            return ResponseEntity.ok(tailleMiseAJour);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTaille(@PathVariable Long id) {
        try {
            tailleService.deleteTaille(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
