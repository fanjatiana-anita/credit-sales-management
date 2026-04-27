package com.my_app.credit_erp.controllers;

import com.my_app.credit_erp.models.Pack;
import com.my_app.credit_erp.dto.PackDto;
import com.my_app.credit_erp.services.PackService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import java.util.List;

import com.my_app.credit_erp.dto.response.PackResponseDto;

@RestController 
@RequestMapping("/api/packs")
@CrossOrigin("*")
public class PackController {
    @Autowired
    PackService packService;

    @GetMapping 
    public List<PackResponseDto> list() {
        return packService.getAllPacks();
    }

    @PostMapping 
    public Pack create(@RequestBody @Valid  PackDto pack) {
        return packService.saveFullPack(pack);
    }
    @GetMapping("/{id}")
    public PackResponseDto getById(@PathVariable Integer id) {
        return packService.getById(id);
    }

}
