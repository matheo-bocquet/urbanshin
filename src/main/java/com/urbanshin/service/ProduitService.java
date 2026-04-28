package com.urbanshin.service;

import com.urbanshin.model.Produit;
import com.urbanshin.model.ProduitTaille;
import com.urbanshin.repository.ProduitRepository;
import com.urbanshin.repository.ProduitTailleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProduitService {

    private final ProduitRepository produitRepository;
    private final ProduitTailleRepository produitTailleRepository;

    @Transactional(readOnly = true)
    public List<Produit> getAllProduits() {
        return produitRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Produit> getProduitsDisponibles() {
        return produitRepository.findByDisponible(true);
    }

    @Transactional(readOnly = true)
    public Optional<Produit> getProduitById(Long id) {
        return produitRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Produit> getProduitsByCategorie(Long categorieId) {
        return produitRepository.findByCategorieIdAndDisponible(categorieId);
    }

    @Transactional(readOnly = true)
    public List<Produit> searchProduits(String nom) {
        return produitRepository.findByNomContainingIgnoreCase(nom);
    }

    @Transactional(readOnly = true)
    public List<Produit> getProduitsByPrixRange(BigDecimal prixMin, BigDecimal prixMax) {
        return produitRepository.findByPrixBetween(prixMin, prixMax);
    }

    @Transactional(readOnly = true)
    public List<ProduitTaille> getTaillesDisponiblesPourProduit(Long produitId) {
        return produitTailleRepository.findByProduitIdAndStockGreaterThanZero(produitId);
    }

    @Transactional
    public Produit createProduit(Produit produit) {
        return produitRepository.save(produit);
    }

    @Transactional
    public Produit updateProduit(Long id, Produit produitDetails) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + id));

        produit.setNom(produitDetails.getNom());
        produit.setDescription(produitDetails.getDescription());
        produit.setPrix(produitDetails.getPrix());
        produit.setImageUrl(produitDetails.getImageUrl());
        produit.setDisponible(produitDetails.getDisponible());
        produit.setCategorie(produitDetails.getCategorie());
        produit.setFournisseur(produitDetails.getFournisseur());

        return produitRepository.save(produit);
    }

    @Transactional
    public void deleteProduit(Long id) {
        if (!produitRepository.existsById(id)) {
            throw new RuntimeException("Produit non trouvé avec l'id: " + id);
        }
        produitRepository.deleteById(id);
    }

    @Transactional
    public Produit toggleDisponibilite(Long id) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + id));

        produit.setDisponible(!produit.getDisponible());
        return produitRepository.save(produit);
    }

    @Transactional
    public ProduitTaille ajouterStock(Long produitId, Long tailleId, Integer quantite) {
        Optional<ProduitTaille> existant = produitTailleRepository.findByProduitIdAndTailleId(produitId, tailleId);

        if (existant.isPresent()) {
            ProduitTaille pt = existant.get();
            pt.setStock(pt.getStock() + quantite);
            return produitTailleRepository.save(pt);
        } else {
            throw new RuntimeException("Association produit-taille non trouvée");
        }
    }

    @Transactional
    public boolean verifierStock(Long produitId, Long tailleId, Integer quantite) {
        Optional<ProduitTaille> produitTaille = produitTailleRepository.findByProduitIdAndTailleId(produitId, tailleId);
        return produitTaille.isPresent() && produitTaille.get().getStock() >= quantite;
    }
}
