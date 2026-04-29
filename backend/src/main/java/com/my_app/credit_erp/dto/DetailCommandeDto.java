package com.my_app.credit_erp.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class DetailCommandeDto {

    private Integer idProduit;

    private Integer idPack;

    private BigDecimal budgetUnitaireClient;

    private BigDecimal prixUnitairePrevu;

    @NotNull
    @Min(value = 1, message = "La quantité doit être au moins 1")
    private int quantite;

    private String description;


}