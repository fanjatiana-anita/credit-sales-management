package com.my_app.credit_erp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProduitDto {
 
    @NotNull
    private int idCategorie;

    @NotBlank(message="obligatoire")
    private String nom;

    private String description;

}
