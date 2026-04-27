package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "type_mouvement_stocks")
@Data
public class TypeMouvementStock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String source;

}
