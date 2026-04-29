package com.my_app.credit_erp.dto.responses;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LignePackResponseDto {

    private String nomProduit;
    private int quantite;

}