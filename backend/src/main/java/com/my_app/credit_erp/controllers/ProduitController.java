package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Produit;
import com.my_app.credit_erp.dto.ProduitDto;
import com.my_app.credit_erp.services.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/produits")
@CrossOrigin("*")
public class ProduitController {
    @Autowired
    ProduitService produitService;

    @GetMapping 
    public List<Produit> list() {
        return produitService.getAllProduits();
    }

    @PostMapping 
    public Produit create(@RequestBody @Valid  ProduitDto produit) {
        return produitService.saveProduit(produit);
    }
}
