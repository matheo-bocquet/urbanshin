package com.urbanshin.controller;

import com.urbanshin.model.Produit;
import com.urbanshin.model.ProduitTaille;
import com.urbanshin.service.ProduitService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/produits")
@RequiredArgsConstructor
public class ProduitController {

    private final ProduitService produitService;

    @GetMapping
    public ResponseEntity<List<Produit>> getAllProduits() {
        return ResponseEntity.ok(produitService.getAllProduits());
    }

    @GetMapping("/disponibles")
    public ResponseEntity<List<Produit>> getProduitsDisponibles() {
        return ResponseEntity.ok(produitService.getProduitsDisponibles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Produit> getProduitById(@PathVariable Long id) {
        return produitService.getProduitById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/categorie/{categorieId}")
    public ResponseEntity<List<Produit>> getProduitsByCategorie(@PathVariable Long categorieId) {
        return ResponseEntity.ok(produitService.getProduitsByCategorie(categorieId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Produit>> searchProduits(@RequestParam String nom) {
        return ResponseEntity.ok(produitService.searchProduits(nom));
    }

    @GetMapping("/prix")
    public ResponseEntity<List<Produit>> getProduitsByPrixRange(
            @RequestParam BigDecimal min,
            @RequestParam BigDecimal max) {
        return ResponseEntity.ok(produitService.getProduitsByPrixRange(min, max));
    }

    @GetMapping("/{id}/tailles")
    public ResponseEntity<List<ProduitTaille>> getTaillesDisponibles(@PathVariable Long id) {
        return ResponseEntity.ok(produitService.getTaillesDisponiblesPourProduit(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Produit> createProduit(@Valid @RequestBody Produit produit) {
        Produit nouveauProduit = produitService.createProduit(produit);
        return ResponseEntity.status(HttpStatus.CREATED).body(nouveauProduit);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Produit> updateProduit(
            @PathVariable Long id,
            @Valid @RequestBody Produit produit) {
        try {
            Produit produitMisAJour = produitService.updateProduit(id, produit);
            return ResponseEntity.ok(produitMisAJour);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteProduit(@PathVariable Long id) {
        try {
            produitService.deleteProduit(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{id}/toggle-disponibilite")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Produit> toggleDisponibilite(@PathVariable Long id) {
        try {
            Produit produit = produitService.toggleDisponibilite(id);
            return ResponseEntity.ok(produit);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{produitId}/tailles/{tailleId}/stock")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ProduitTaille> ajouterStock(
            @PathVariable Long produitId,
            @PathVariable Long tailleId,
            @RequestParam Integer quantite) {
        try {
            ProduitTaille produitTaille = produitService.ajouterStock(produitId, tailleId, quantite);
            return ResponseEntity.ok(produitTaille);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
