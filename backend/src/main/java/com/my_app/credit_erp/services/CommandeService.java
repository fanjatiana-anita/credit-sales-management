package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Commande;
import com.my_app.credit_erp.repositories.CommandeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CommandeService {
    @Autowired 
    private CommandeRepository CommandeRepository;

    public Commande saveCommande (Commande commande ) {
        return CommandeRepository.save(commande);
    }

    public List <Commande> getAllCommandes() {
        return CommandeRepository.findAll();
    }

    public Optional<Commande> findCommande (int id) {
        return CommandeRepository.findById(id);
    }

    public Commande saveFullCommande(Commande c) {
        if(c.getDetailCommandes() != null) {
            c.getDetailCommandes().forEach(detail -> detail.setCommande(c));
        }
        return c;
    }
}
