package com.urbanshin.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "tailles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(exclude = "produitTailles")
@ToString(exclude = "produitTailles")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Taille {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom de la taille est obligatoire")
    @Size(min = 1, max = 10)
    @Column(nullable = false, unique = true, length = 10)
    private String nom; // XS, S, M, L, XL, XXL, etc.

    @Column(length = 255)
    private String description;

    @OneToMany(mappedBy = "taille", cascade = CascadeType.ALL)
    @JsonIgnore
    private Set<ProduitTaille> produitTailles = new HashSet<>();
}
