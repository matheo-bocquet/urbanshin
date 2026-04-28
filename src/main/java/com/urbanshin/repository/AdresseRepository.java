package com.urbanshin.repository;

import com.urbanshin.model.Adresse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdresseRepository extends JpaRepository<Adresse, Long> {

    List<Adresse> findByUtilisateurId(Long utilisateurId);

    Optional<Adresse> findByUtilisateurIdAndAdressePrincipale(Long utilisateurId, Boolean adressePrincipale);
}
