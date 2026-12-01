package com.arenahub.arenahub.database.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.enums.TipoCliente;

public interface IClienteRepository extends JpaRepository<Cliente, Long> {

    boolean existsByNomeAndTipo(String nome, TipoCliente tipo);

    List<Cliente> findByTipoOrderByNomeAsc(TipoCliente tipo);

    Optional<Cliente> findByIdClienteAndTipo(long idCliente, TipoCliente tipo);
}
