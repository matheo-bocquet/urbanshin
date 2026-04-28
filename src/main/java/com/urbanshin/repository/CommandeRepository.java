package com.urbanshin.repository;

import com.urbanshin.model.Commande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Long> {

    List<Commande> findByUtilisateurId(Long utilisateurId);

    List<Commande> findByStatut(String statut);

    List<Commande> findByUtilisateurIdAndStatut(Long utilisateurId, String statut);

    List<Commande> findByDateCommandeBetween(LocalDateTime dateDebut, LocalDateTime dateFin);

    @Query("SELECT c FROM Commande c WHERE c.utilisateur.id = :utilisateurId ORDER BY c.dateCommande DESC")
    List<Commande> findByUtilisateurIdOrderByDateCommandeDesc(@Param("utilisateurId") Long utilisateurId);
}
