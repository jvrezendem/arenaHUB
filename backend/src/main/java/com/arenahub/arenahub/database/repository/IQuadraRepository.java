package com.arenahub.arenahub.database.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import com.arenahub.arenahub.database.models.Quadra;

import jakarta.persistence.LockModeType;

public interface IQuadraRepository extends JpaRepository<Quadra, Long> {

    Optional<Quadra> findByNome(String nome);

    List<Quadra> findByAtivaTrueOrderByIdQuadraAsc();

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Quadra> findComBloqueioByIdQuadra(long idQuadra);
}
