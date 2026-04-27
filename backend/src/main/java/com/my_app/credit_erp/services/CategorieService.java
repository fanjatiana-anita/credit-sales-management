package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Categorie;
import com.my_app.credit_erp.repositories.CategorieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategorieService {
    @Autowired 
    private CategorieRepository categorieRepository;

    public Categorie saveCategorie(Categorie categorie) {
        return categorieRepository.save(categorie);
    }
    
    public List<Categorie> getAllCategories() {
        return categorieRepository.findAll();
    }

    public Optional<Categorie> getCategorieById(int id) {
        return categorieRepository.findById(id);
    }
    
}
