package com.urbanshin.repository;

import com.urbanshin.model.ProduitTaille;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProduitTailleRepository extends JpaRepository<ProduitTaille, Long> {

    List<ProduitTaille> findByProduitId(Long produitId);

    List<ProduitTaille> findByTailleId(Long tailleId);

    Optional<ProduitTaille> findByProduitIdAndTailleId(Long produitId, Long tailleId);

    @Query("SELECT pt FROM ProduitTaille pt WHERE pt.produit.id = :produitId AND pt.stock > 0")
    List<ProduitTaille> findByProduitIdAndStockGreaterThanZero(@Param("produitId") Long produitId);
}
