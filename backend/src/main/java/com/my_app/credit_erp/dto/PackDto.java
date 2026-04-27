package com.my_app.credit_erp.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PackDto {

    @NotBlank(message="obligatoire")
    private String nom;

    private String description;

    @NotEmpty
    @Valid
    private List<LignePackDto> lignePacksDto;

}
