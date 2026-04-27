package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Entity
@Table(name = "ligne_packs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LignePack {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "pack_id")
    private Pack pack;

    @ManyToOne
    @JoinColumn(name = "produit_id")
    private Produit produit;

    private int quantite;

    public LignePack(Pack pa, Produit pro,int quantite) {
        this.pack = pa;
        this.produit = pro;
        this.quantite = quantite;
    }

    public LignePack(Produit pro,int quantite) {
        this.produit = pro;
        this.quantite = quantite;
    }



}