package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "commandes")
@Data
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

    private LocalDateTime date;

    @OneToMany(mappedBy="commande", cascade=CascadeType.ALL,orphanRemoval=true)
    private List<DetailCommande> detailCommandes;

}
