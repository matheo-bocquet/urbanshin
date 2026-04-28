package com.urbanshin.repository;

import com.urbanshin.model.Fournisseur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FournisseurRepository extends JpaRepository<Fournisseur, Long> {

    Optional<Fournisseur> findByNom(String nom);

    Optional<Fournisseur> findByEmail(String email);
}
