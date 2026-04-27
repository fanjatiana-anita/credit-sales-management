package com.my_app.credit_erp.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "statuts")
@Data
public class Statut {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	@Column(unique = true)
	private String statut;

}
