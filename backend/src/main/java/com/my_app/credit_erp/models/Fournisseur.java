package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
@Entity
@Table(name = "fournisseurs")
@Data
public class Fournisseur {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

    @NotBlank(message="obligatoire")
	private String nom;

    @NotBlank(message="obligatoire")
	private String emplacement;

    @NotBlank(message="obligatoire")
	private String telephone;

}
