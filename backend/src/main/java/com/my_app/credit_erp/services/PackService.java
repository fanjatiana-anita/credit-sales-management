package com.my_app.credit_erp.services;

import java.util.ArrayList;

import com.my_app.credit_erp.models.Pack;
import com.my_app.credit_erp.models.Produit;
import com.my_app.credit_erp.dto.PackDto;
import com.my_app.credit_erp.dto.LignePackDto;
import com.my_app.credit_erp.repositories.PackRepository;
import com.my_app.credit_erp.services.LignePackService;
import com.my_app.credit_erp.services.ProduitService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

import com.my_app.credit_erp.dto.response.LignePackResponseDto;
import com.my_app.credit_erp.dto.response.PackResponseDto;
import com.my_app.credit_erp.models.LignePack;

import lombok.Data;

@Service
public class PackService {
    @Autowired 
    private PackRepository packRepository;

    @Autowired
    private LignePackService lignePackService;

    @Autowired
    private ProduitService produitService;

    public Pack savePack (Pack pack ) {
        return packRepository.save(pack);
    }

    public List <PackResponseDto> getAllPacks() {
        List<Pack> packs = packRepository.findAll();
        List<PackResponseDto> packsDto = new ArrayList<>();

        for (Pack p : packs) {
            PackResponseDto dto = new PackResponseDto();
            dto.setId(p.getId());
            dto.setNom(p.getNom());
            dto.setDescription(p.getDescription());
            List<LignePackResponseDto> lp = lignePackService.getAllLignePacks();
            dto.setLignePacksDto(lp);

            packsDto.add(dto);
        }

        return packsDto;
    }


    public Optional<Pack> findPack (int id) {
        return packRepository.findById(id);
    }

    // public PackResponseDto getById(Integer id) {
    //     Pack l = packRepository.findById(id)
    //         .orElseThrow(() -> new RuntimeException("LignePack introuvable"));

    //     PackResponseDto dto = new PackResponseDto();
    //     dto.setId(l.getId());
    //     dto.setNom(l.getNom());
    //     dto.setDescription(l.getDescription());

    //     List<LignePackResponseDto> lp = lignePackService.getById(l.getId());
    //     dto.setLignePacksDto(lp);

    //     return dto;
    // }

    public PackResponseDto getById(Integer id) {
        Pack p = packRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Pack introuvable"));

        PackResponseDto dto = new PackResponseDto();
        dto.setId(p.getId());
        dto.setNom(p.getNom());
        dto.setDescription(p.getDescription());

        List<LignePackResponseDto> lignes =
            p.getLignePacks().stream()
                .map(l -> {
                    LignePackResponseDto d = new LignePackResponseDto();
                    d.setNomProduit(l.getProduit().getNom());
                    d.setQuantite(l.getQuantite());
                    return d;
                })
                .toList();

        dto.setLignePacksDto(lignes);

        return dto;
    }

    // public Pack saveFullPack (PackDto p) {
        
    //     Pack pack = Pack.builder()
    //                 .
    //     if(p.getLignePacksDto() != null) {
    //         p.getLignePacksDto().forEach(ligne -> ligne.setPack(p));
    //     }
    //     return packRepository.save(p);
    // }

    public Pack saveFullPack (PackDto dto) {
        List<LignePackDto> lignePackDtos = dto.getLignePacksDto();

          Pack pack = Pack.builder()
                    .nom(dto.getNom())
                    .description(dto.getDescription())
                    .build();

        List<LignePack> lignePacks = lignePackDtos.stream()
                                    .map(ligneDto -> {
                                        LignePack lp = new LignePack();
                                        Produit p = produitService.findProduit(ligneDto.getIdProduit())
                                                    .orElseThrow(() -> new RuntimeException("Produit introuvable"));
                                        lp.setProduit(p);
                                        lp.setQuantite(ligneDto.getQuantite());
                                        lp.setPack(pack);
                                        return lp;
                                    })
                                    .toList();
                                
        pack.setLignePacks(lignePacks);                           

        return packRepository.save(pack);
    } 


}

