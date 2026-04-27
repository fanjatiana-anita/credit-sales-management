package com.my_app.credit_erp.repositories;
import com.my_app.credit_erp.models.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaiementRepository extends JpaRepository<Paiement, Integer> {}
