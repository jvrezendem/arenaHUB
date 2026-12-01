package com.arenahub.arenahub.database.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.MovimentacaoCredito;

public interface IMovimentacaoCreditoRepository extends JpaRepository<MovimentacaoCredito, Long>{

    List<MovimentacaoCredito> findByIdClienteOrderByRegistradaEmDescIdMovimentacaoDesc(Cliente cliente);
}