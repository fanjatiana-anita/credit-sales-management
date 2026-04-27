package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "paiements")
@Data
public class Paiement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "echeance_id")
    private Echeance echeance;

    private LocalDateTime date;
    private BigDecimal montant;

    @ManyToOne
    @JoinColumn(name = "paiement_type_id")
    private PaiementType paiementType;

    @ManyToOne
    @JoinColumn(name = "statut_id")
    private Statut statut;

}
