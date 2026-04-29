package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "detail_commandes")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DetailCommande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "commande_id")
    private Commande commande;

    @ManyToOne
    @JoinColumn(name = "produit_id")
    private Produit produit;

    @ManyToOne
    @JoinColumn(name = "pack_id")
    private Pack pack;

    
    private String description;

    private BigDecimal budgetUnitaireClient;
    private BigDecimal prixUnitairePrevu;
    private int quantite;

}
