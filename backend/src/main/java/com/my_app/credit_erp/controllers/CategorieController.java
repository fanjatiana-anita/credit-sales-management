package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Categorie;
import com.my_app.credit_erp.services.CategorieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/categories")
@CrossOrigin("*")
public class CategorieController {
    @Autowired
    private CategorieService categorieService;

    @GetMapping
    public List<Categorie> list() {
        return categorieService.getAllCategories();
    }

    @PostMapping 
    public Categorie create(@RequestBody  @Valid Categorie c) {
        System.out.println("VALIDATION ACTIVÉE");
        return categorieService.saveCategorie(c);
    }
    
    
}
