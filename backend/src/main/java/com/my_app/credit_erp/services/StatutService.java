package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Statut;
import com.my_app.credit_erp.repositories.StatutRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StatutService {
    @Autowired 
    private StatutRepository statutRepository;

    public Statut saveStatut(Statut s) {
        return statutRepository.save(s);
    }
    
    public List<Statut> getAllStatuts() {
        return statutRepository.findAll();
    }

    public Optional<Statut> getStatutById(int id) {
        return statutRepository.findById(id);
    }
    
}
