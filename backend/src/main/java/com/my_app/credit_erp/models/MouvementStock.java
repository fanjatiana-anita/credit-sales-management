package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "mouvement_stocks")
@Data
public class MouvementStock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "produit_id")
    private Produit produit;

    private int quantite;
    private LocalDateTime date;

    @ManyToOne
    @JoinColumn(name = "type_mouvement_id")
    private TypeMouvementStock typeMouvement;

}
