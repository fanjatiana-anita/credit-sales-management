package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "echeances")
@Data
public class Echeance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "contrat_id")
    private Contrat contrat;

    private LocalDate date_prevue;
    private LocalDate datePaiementReel;
    private BigDecimal montantPrevu;
    private BigDecimal montantPaye;

    @ManyToOne
    @JoinColumn(name = "statut_id")
    private Statut statut;

}
