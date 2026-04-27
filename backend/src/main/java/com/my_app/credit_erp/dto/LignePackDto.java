package com.my_app.credit_erp.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LignePackDto {

    @NotNull
    private int idProduit;

    @NotNull
    private int quantite;

}