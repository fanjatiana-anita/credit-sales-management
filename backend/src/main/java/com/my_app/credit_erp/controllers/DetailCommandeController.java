package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.DetailCommande;
import com.my_app.credit_erp.services.DetailCommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/detail-commandes")
@CrossOrigin("*")
public class DetailCommandeController {
    @Autowired
    DetailCommandeService detailCommandeService;

    @GetMapping 
    public List<DetailCommande> list() {
        return detailCommandeService.getAllDetailCommandes();
    }

    @PostMapping 
    public DetailCommande create(@RequestBody @Valid  DetailCommande detailCommande) {
        return detailCommandeService.saveDetailCommande(detailCommande);
    }
}
