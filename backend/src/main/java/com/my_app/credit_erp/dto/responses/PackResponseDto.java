package com.my_app.credit_erp.dto.responses;

import java.util.List;

import com.my_app.credit_erp.dto.LignePackDto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PackResponseDto {

    @NotNull
    private int id;

    @NotBlank(message="obligatoire")
    private String nom;

    private String description;

    @NotEmpty
    @Valid
    private List<LignePackResponseDto> lignePacksDto;

}
