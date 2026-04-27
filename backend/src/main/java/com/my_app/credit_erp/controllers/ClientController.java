package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Client;
import com.my_app.credit_erp.services.ClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/clients")
@CrossOrigin("*")
public class ClientController {
    @Autowired
    private ClientService clientService;

    @GetMapping
    public List<Client> list() {
        return clientService.getAllClients();
    }

    @PostMapping 
    public Client create(@RequestBody  @Valid Client client) {
        System.out.println("VALIDATION ACTIVÉE");
        return clientService.saveClient(client);
    }
    
    
}
