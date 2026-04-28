package com.urbanshin.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "adresses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Adresse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "La rue est obligatoire")
    @Size(min = 5, max = 255)
    @Column(nullable = false, length = 255)
    private String rue;

    @NotBlank(message = "La ville est obligatoire")
    @Size(min = 2, max = 100)
    @Column(nullable = false, length = 100)
    private String ville;

    @NotBlank(message = "Le code postal est obligatoire")
    @Size(min = 5, max = 10)
    @Column(nullable = false, length = 10)
    private String codePostal;

    @Column(length = 100)
    private String pays = "France";

    @Column(nullable = false)
    private Boolean adressePrincipale = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "utilisateur_id", nullable = false)
    private Utilisateur utilisateur;

    @OneToMany(mappedBy = "adresse", cascade = CascadeType.ALL)
    private Set<Commande> commandes = new HashSet<>();
}
