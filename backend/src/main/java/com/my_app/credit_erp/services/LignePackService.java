package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.LignePack;
import com.my_app.credit_erp.dto.LignePackDto;
import com.my_app.credit_erp.repositories.LignePackRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

import com.my_app.credit_erp.dto.response.LignePackResponseDto;
import com.my_app.credit_erp.models.Produit;

@Service
public class LignePackService {
    @Autowired 
    private LignePackRepository packRepository;

    @Autowired
    private ProduitService produitService;

    public LignePack saveLignePack (LignePackDto pack ) {
        Produit produit = produitService.findProduit(pack.getIdProduit())
                            .orElseThrow(()-> new RuntimeException("Produit introuvable"));

        LignePack ligne = new LignePack(produit,pack.getQuantite());
        return packRepository.save(ligne);
    }

    public List <LignePackResponseDto> getAllLignePacks() {
        List <LignePack> ligne = packRepository.findAll(); 
        List <LignePackResponseDto> dto = ligne.stream()
                                        .map(l -> {
                                            LignePackResponseDto ldto = new LignePackResponseDto();
                                            ldto.setNomProduit(l.getProduit().getNom());
                                            ldto.setQuantite(l.getQuantite());
                                            return ldto;
                                        })
                                        .toList();

        return dto;
    }

    public LignePackResponseDto getById(Integer id) {
        LignePack l = packRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("LignePack introuvable"));

        LignePackResponseDto dto = new LignePackResponseDto();
        dto.setNomProduit(l.getProduit().getNom());
        dto.setQuantite(l.getQuantite());

        return dto;
    }
}
