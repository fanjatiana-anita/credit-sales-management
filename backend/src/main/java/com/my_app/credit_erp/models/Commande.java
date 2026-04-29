package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "commandes")  
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Commande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    @ManyToOne
    @JoinColumn(name = "statut_id")
    private Statut statut;

    private BigDecimal montantEstime;
    
    private String commentaire;

    private LocalDate date;

    @OneToMany(mappedBy="commande", cascade=CascadeType.ALL,orphanRemoval=true)
    private List<DetailCommande> detailCommandes;

}
