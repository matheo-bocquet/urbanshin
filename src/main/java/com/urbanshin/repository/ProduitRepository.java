package com.urbanshin.repository;

import com.urbanshin.model.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProduitRepository extends JpaRepository<Produit, Long> {

    List<Produit> findByDisponible(Boolean disponible);

    List<Produit> findByCategorieId(Long categorieId);

    List<Produit> findByFournisseurId(Long fournisseurId);

    List<Produit> findByNomContainingIgnoreCase(String nom);

    List<Produit> findByPrixBetween(BigDecimal prixMin, BigDecimal prixMax);

    @Query("SELECT p FROM Produit p WHERE p.categorie.id = :categorieId AND p.disponible = true")
    List<Produit> findByCategorieIdAndDisponible(@Param("categorieId") Long categorieId);
}
