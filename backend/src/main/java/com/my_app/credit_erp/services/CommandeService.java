package com.my_app.credit_erp.services;

import com.my_app.credit_erp.models.Client;
import com.my_app.credit_erp.models.Commande;
import com.my_app.credit_erp.models.DetailCommande;
import com.my_app.credit_erp.models.Pack;
import com.my_app.credit_erp.models.Produit;
import com.my_app.credit_erp.models.Statut;
import com.my_app.credit_erp.repositories.CommandeRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

import com.my_app.credit_erp.dto.CommandeDto;
import com.my_app.credit_erp.dto.DetailCommandeDto;

@Service
public class CommandeService {
    @Autowired 
    private CommandeRepository CommandeRepository;

    @Autowired 
    private ClientService clientService;

     @Autowired 
    private StatutService statutService;

    @Autowired 
    private ProduitService produitService;

    @Autowired 
    private PackService packService;

    public Commande saveCommande (Commande commande ) {
        return CommandeRepository.save(commande);
    }

    public List <Commande> getAllCommandes() {
        return CommandeRepository.findAll();
    }

    public Optional<Commande> findCommande (int id) {
        return CommandeRepository.findById(id);
    }

    public Commande saveFullCommande(CommandeDto cDto) throws Exception {
        List<DetailCommandeDto> detailCommandeDto = cDto.getDetailCommandes();
        if (cDto.getIdClient() == null) {
            throw new RuntimeException("IdClient ne peut pas être null");
        }
        Client c = clientService.getClientById(cDto.getIdClient())
                    .orElseThrow(() -> new RuntimeException("Client introuvable"));
        Statut s = statutService.getStatutById(1)
                    .orElseThrow(() -> new RuntimeException("Status introuvable"));

        Commande commande = Commande.builder()
                            .client(c)
                            .statut(s)
                            .montantEstime(cDto.getMontantEstime())
                            .commentaire(cDto.getCommentaire())
                            .date(cDto.getDate())
                            .build();

        List<DetailCommande> details = detailCommandeDto.stream()
                                        .map(detail -> { 
                                            DetailCommande d = new DetailCommande();
                                            Produit p = null;
                                            Pack pack = null;
                                            if (detail.getIdProduit() != null) {
                                                p =  produitService.findProduit(detail.getIdProduit())
                                                            .orElseThrow(()-> new RuntimeException("Produit introuvable"));
                                            }
                                            if (detail.getIdPack() != null) {
                                                pack = packService.findPack(detail.getIdPack())
                                                            .orElseThrow(() -> new RuntimeException("Pack introuvable"));
                                            }
                                            if(p != null && pack != null) {
                                                throw new RuntimeException("Ne choisir que de remplir entre produit et pack");
                                            }
                                            if (p == null && pack == null) {
                                                throw new RuntimeException("Veuillez choisir un produit ou un pack");
                                            }
                                            d.setProduit(p);
                                            d.setPack(pack);
                                            d.setDescription(detail.getDescription());
                                            d.setBudgetUnitaireClient(detail.getBudgetUnitaireClient());
                                            d.setPrixUnitairePrevu(detail.getPrixUnitairePrevu());
                                            d.setQuantite(detail.getQuantite());
                                            return d;
                                        })
                                        .toList();
        commande.setDetailCommandes(details);
        
        if(commande.getDetailCommandes() != null) {
            commande.getDetailCommandes().forEach(detail -> detail.setCommande(commande));
        }
        return commande;
    }
}
