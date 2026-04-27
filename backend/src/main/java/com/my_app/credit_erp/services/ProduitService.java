package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Produit;
import com.my_app.credit_erp.dto.ProduitDto;
import com.my_app.credit_erp.repositories.ProduitRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

import com.my_app.credit_erp.models.Categorie;

@Service
public class ProduitService {
    @Autowired 
    private ProduitRepository produitRepository;

    @Autowired
    private CategorieService categorieService;

    public Produit saveProduit (ProduitDto dto ) {

        Categorie categorie = categorieService.getCategorieById(dto.getIdCategorie())
                                .orElseThrow(() -> new RuntimeException("Categorie introuvable"));
        Produit p =  Produit.builder()
                    .nom(dto.getNom())
                    .categorie(categorie)
                    .description(dto.getDescription())
                    .build();


        return produitRepository.save(p);
    }

    public List <Produit> getAllProduits() {
        return produitRepository.findAll();
    }

    public Optional<Produit> findProduit (int id) {
        return produitRepository.findById(id);
    }
}
