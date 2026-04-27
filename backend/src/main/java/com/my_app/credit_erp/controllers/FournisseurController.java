package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Fournisseur;
import com.my_app.credit_erp.services.FournisseurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/fournisseurs")
@CrossOrigin("*")
public class FournisseurController {
    @Autowired
    FournisseurService fournisseurService;

    @GetMapping 
    public List<Fournisseur> list() {
        return fournisseurService.getAllFournisseurs();
    }

    @PostMapping 
    public Fournisseur create(@RequestBody @Valid  Fournisseur fournisseur) {
        return fournisseurService.saveFournisseur(fournisseur);
    }
}
