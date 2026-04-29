package com.my_app.credit_erp.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CommandeDto {

    @NotNull(message = "idClient ne peut pas être null")
    private Integer idClient;

    private Integer idStatus;

    private BigDecimal montantEstime;

    private String commentaire;

    @NotNull
    private LocalDate date;

    @NotEmpty
    private List<DetailCommandeDto> detailCommandes;

}