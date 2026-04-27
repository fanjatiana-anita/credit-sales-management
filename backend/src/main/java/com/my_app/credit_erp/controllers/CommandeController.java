package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Commande;
import com.my_app.credit_erp.services.CommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/commandes")
@CrossOrigin("*")
public class CommandeController {
    @Autowired
    CommandeService commandeService;

    @GetMapping 
    public List<Commande> list() {
        return commandeService.getAllCommandes();
    }

    @PostMapping 
    public Commande create(@RequestBody @Valid  Commande fournisseur) {
        return commandeService.saveCommande(fournisseur);
    }
}
