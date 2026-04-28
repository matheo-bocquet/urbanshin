package com.urbanshin.repository;

import com.urbanshin.model.Taille;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TailleRepository extends JpaRepository<Taille, Long> {

    Optional<Taille> findByNom(String nom);

    boolean existsByNom(String nom);
}
