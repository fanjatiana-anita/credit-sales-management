package com.my_app.credit_erp.models;

import jakarta.persistence.*;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "packs")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Pack {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String nom;
    
    private String description;

    @OneToMany(mappedBy="pack" ,cascade = CascadeType.ALL,orphanRemoval = true)
    private List<LignePack> lignePacks;

}
