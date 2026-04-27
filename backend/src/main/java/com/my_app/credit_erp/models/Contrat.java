package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "contrats")
@Data
public class Contrat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @ManyToOne
    @JoinColumn(name = "commande_id")
    private Commande commande;

    private BigDecimal montantTotal;
    private BigDecimal resteApayer;

    private LocalDateTime date;

    @ManyToOne
    @JoinColumn(name = "frequence_paiement_id")
    private FrequencePaiement frequencePaiement;

    private Integer jour_du_mois;
    private Integer jour_semaine;
    private Boolean fin_du_mois;

    @ManyToOne
    @JoinColumn(name = "statut_id")
    private Statut statut;

}
