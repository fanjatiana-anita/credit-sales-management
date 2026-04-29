package com.my_app.credit_erp.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LignePackDto {

    @NotNull(message = "idProduit ne peut pas être null")
    private int idProduit;

    @NotNull(message = "quantite ne peut pas être null")
    @Min(value = 1, message = "La quantité doit être au moins 1")
    private int quantite;

}