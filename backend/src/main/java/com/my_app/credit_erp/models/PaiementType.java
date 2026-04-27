package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "paiement_types")
@Data
public class PaiementType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String type;

}
