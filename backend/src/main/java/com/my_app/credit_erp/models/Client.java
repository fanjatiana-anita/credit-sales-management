package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Entity
@Table(name="clients")
@Data 
@AllArgsConstructor
@NoArgsConstructor
public class Client {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @NotBlank(message="obligatoire")
    private String nom;

    @NotBlank(message="obligatoire")
    private String prenom;

    @NotBlank(message="obligatoire")
    @Column(unique = true)
    private String cin;

    @NotBlank(message="obligatoire")
    private String telephone;

    @NotBlank(message="obligatoire")
    private String adresse;

    // public Client () {

    // }


}