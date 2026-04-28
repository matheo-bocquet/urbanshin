package com.urbanshin.service;

import com.urbanshin.model.Taille;
import com.urbanshin.repository.TailleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TailleService {

    private final TailleRepository tailleRepository;

    @Transactional(readOnly = true)
    public List<Taille> getAllTailles() {
        return tailleRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Taille> getTailleById(Long id) {
        return tailleRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Taille> getTailleByNom(String nom) {
        return tailleRepository.findByNom(nom);
    }

    @Transactional
    public Taille createTaille(Taille taille) {
        if (tailleRepository.existsByNom(taille.getNom())) {
            throw new RuntimeException("Une taille avec ce nom existe déjà");
        }
        return tailleRepository.save(taille);
    }

    @Transactional
    public Taille updateTaille(Long id, Taille tailleDetails) {
        Taille taille = tailleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Taille non trouvée avec l'id: " + id));

        if (!taille.getNom().equals(tailleDetails.getNom())) {
            if (tailleRepository.existsByNom(tailleDetails.getNom())) {
                throw new RuntimeException("Une taille avec ce nom existe déjà");
            }
        }

        taille.setNom(tailleDetails.getNom());
        taille.setDescription(tailleDetails.getDescription());

        return tailleRepository.save(taille);
    }

    @Transactional
    public void deleteTaille(Long id) {
        if (!tailleRepository.existsById(id)) {
            throw new RuntimeException("Taille non trouvée avec l'id: " + id);
        }
        tailleRepository.deleteById(id);
    }
}
