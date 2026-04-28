package com.urbanshin.service;

import com.urbanshin.model.Categorie;
import com.urbanshin.repository.CategorieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CategorieService {

    private final CategorieRepository categorieRepository;

    @Transactional(readOnly = true)
    public List<Categorie> getAllCategories() {
        return categorieRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Categorie> getCategorieById(Long id) {
        return categorieRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Categorie> getCategorieByNom(String nom) {
        return categorieRepository.findByNom(nom);
    }

    @Transactional
    public Categorie createCategorie(Categorie categorie) {
        if (categorieRepository.existsByNom(categorie.getNom())) {
            throw new RuntimeException("Une catégorie avec ce nom existe déjà");
        }
        return categorieRepository.save(categorie);
    }

    @Transactional
    public Categorie updateCategorie(Long id, Categorie categorieDetails) {
        Categorie categorie = categorieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Catégorie non trouvée avec l'id: " + id));

        // Vérifier si le nouveau nom existe déjà (sauf si c'est le même)
        if (!categorie.getNom().equals(categorieDetails.getNom())) {
            if (categorieRepository.existsByNom(categorieDetails.getNom())) {
                throw new RuntimeException("Une catégorie avec ce nom existe déjà");
            }
        }

        categorie.setNom(categorieDetails.getNom());
        categorie.setDescription(categorieDetails.getDescription());
        categorie.setImageUrl(categorieDetails.getImageUrl());

        return categorieRepository.save(categorie);
    }

    @Transactional
    public void deleteCategorie(Long id) {
        if (!categorieRepository.existsById(id)) {
            throw new RuntimeException("Catégorie non trouvée avec l'id: " + id);
        }
        categorieRepository.deleteById(id);
    }
}
