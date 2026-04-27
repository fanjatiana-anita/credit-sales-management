package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Fournisseur;
import com.my_app.credit_erp.repositories.FournisseurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FournisseurService {
    @Autowired 
    private FournisseurRepository fournisseurRepository;

    public Fournisseur saveFournisseur (Fournisseur fournisseur ) {
        return fournisseurRepository.save(fournisseur);
    }

    public List <Fournisseur> getAllFournisseurs() {
        return fournisseurRepository.findAll();
    }

    public Optional<Fournisseur> findFournisseur (int id) {
        return fournisseurRepository.findById(id);
    }
}
