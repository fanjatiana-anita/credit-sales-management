package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "parametres")
@Data
public class Parametre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(unique = true)
    private String code;

    private String valeur;

}
