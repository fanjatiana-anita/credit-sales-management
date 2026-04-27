package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "frequence_paiements")
@Data
public class FrequencePaiement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(unique = true)
    private String frequence;

}
