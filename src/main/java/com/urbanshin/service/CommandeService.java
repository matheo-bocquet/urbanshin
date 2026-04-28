package com.urbanshin.service;

import com.urbanshin.model.Commande;
import com.urbanshin.model.CommandeProduit;
import com.urbanshin.model.ProduitTaille;
import com.urbanshin.repository.CommandeRepository;
import com.urbanshin.repository.ProduitTailleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CommandeService {

    private final CommandeRepository commandeRepository;
    private final ProduitTailleRepository produitTailleRepository;

    @Transactional(readOnly = true)
    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Commande> getCommandeById(Long id) {
        return commandeRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Commande> getCommandesByUtilisateur(Long utilisateurId) {
        return commandeRepository.findByUtilisateurIdOrderByDateCommandeDesc(utilisateurId);
    }

    @Transactional(readOnly = true)
    public List<Commande> getCommandesByStatut(String statut) {
        return commandeRepository.findByStatut(statut);
    }

    @Transactional
    public Commande createCommande(Commande commande) {
        // Vérifier le stock pour chaque produit
        for (CommandeProduit cp : commande.getCommandeProduits()) {
            Optional<ProduitTaille> produitTaille = produitTailleRepository
                    .findByProduitIdAndTailleId(cp.getProduit().getId(), cp.getTaille().getId());

            if (produitTaille.isEmpty() || produitTaille.get().getStock() < cp.getQuantite()) {
                throw new RuntimeException("Stock insuffisant pour le produit: " + cp.getProduit().getNom());
            }
        }

        // Calculer le total
        BigDecimal total = BigDecimal.ZERO;
        for (CommandeProduit cp : commande.getCommandeProduits()) {
            BigDecimal sousTotal = cp.getPrixUnitaire().multiply(new BigDecimal(cp.getQuantite()));
            total = total.add(sousTotal);
            cp.setCommande(commande);
        }
        commande.setTotal(total);
        commande.setStatut("EN_ATTENTE");

        // Sauvegarder la commande
        Commande commandeSauvegardee = commandeRepository.save(commande);

        // Mettre à jour le stock
        for (CommandeProduit cp : commandeSauvegardee.getCommandeProduits()) {
            ProduitTaille pt = produitTailleRepository
                    .findByProduitIdAndTailleId(cp.getProduit().getId(), cp.getTaille().getId())
                    .orElseThrow();
            pt.setStock(pt.getStock() - cp.getQuantite());
            produitTailleRepository.save(pt);
        }

        return commandeSauvegardee;
    }

    @Transactional
    public Commande updateStatutCommande(Long id, String nouveauStatut) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id: " + id));

        // Valider le statut
        List<String> statutsValides = List.of("EN_ATTENTE", "VALIDEE", "EXPEDIEE", "LIVREE", "ANNULEE");
        if (!statutsValides.contains(nouveauStatut)) {
            throw new RuntimeException("Statut invalide: " + nouveauStatut);
        }

        // Si la commande est annulée, remettre le stock
        if (nouveauStatut.equals("ANNULEE") && !commande.getStatut().equals("ANNULEE")) {
            for (CommandeProduit cp : commande.getCommandeProduits()) {
                ProduitTaille pt = produitTailleRepository
                        .findByProduitIdAndTailleId(cp.getProduit().getId(), cp.getTaille().getId())
                        .orElseThrow();
                pt.setStock(pt.getStock() + cp.getQuantite());
                produitTailleRepository.save(pt);
            }
        }

        commande.setStatut(nouveauStatut);
        return commandeRepository.save(commande);
    }

    @Transactional
    public void deleteCommande(Long id) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée avec l'id: " + id));

        // Remettre le stock si la commande n'était pas annulée
        if (!commande.getStatut().equals("ANNULEE")) {
            for (CommandeProduit cp : commande.getCommandeProduits()) {
                ProduitTaille pt = produitTailleRepository
                        .findByProduitIdAndTailleId(cp.getProduit().getId(), cp.getTaille().getId())
                        .orElseThrow();
                pt.setStock(pt.getStock() + cp.getQuantite());
                produitTailleRepository.save(pt);
            }
        }

        commandeRepository.deleteById(id);
    }
}
