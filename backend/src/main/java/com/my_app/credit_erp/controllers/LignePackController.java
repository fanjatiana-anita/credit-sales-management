package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.LignePack;
import com.my_app.credit_erp.dto.LignePackDto;
import com.my_app.credit_erp.dto.response.LignePackResponseDto;
import com.my_app.credit_erp.services.LignePackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController 
@RequestMapping("/api/ligne-packs")
@CrossOrigin("*")
public class LignePackController {
    @Autowired
    LignePackService packService;

    @GetMapping 
    public List<LignePackResponseDto> list() {
        return packService.getAllLignePacks();
    }

    @PostMapping 
    public LignePack create(@RequestBody @Valid  LignePackDto pack) {
        return packService.saveLignePack(pack);
    }

    @GetMapping("/{id}")
    public LignePackResponseDto getById(@PathVariable Integer id) {
        return packService.getById(id);
    }
}
