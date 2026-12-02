package com.arenahub.arenahub.database.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.enums.TipoCliente;

import jakarta.persistence.LockModeType;

public interface IClienteRepository extends JpaRepository<Cliente, Long> {

    boolean existsByNomeAndTipo(String nome, TipoCliente tipo);

    List<Cliente> findByTipoOrderByNomeAsc(TipoCliente tipo);

    List<Cliente> findByNomeIgnoreCaseOrderByTipo(String nome);

    Optional<Cliente> findByIdClienteAndTipo(long idCliente, TipoCliente tipo);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Cliente> findComBloqueioByIdClienteAndTipo(long idCliente, TipoCliente tipo);
}
