package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.DetailCommande;
import com.my_app.credit_erp.repositories.DetailCommandeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DetailCommandeService {
    @Autowired 
    private DetailCommandeRepository detailCommandeRepository;

    public DetailCommande saveDetailCommande (DetailCommande pack ) {
        return detailCommandeRepository.save(pack);
    }

    public List <DetailCommande> getAllDetailCommandes() {
        return detailCommandeRepository.findAll();
    }

    public Optional<DetailCommande> findDetailCommandes (int id) {
        return detailCommandeRepository.findById(id);
    }
}
