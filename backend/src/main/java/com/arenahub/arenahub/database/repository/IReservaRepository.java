package com.arenahub.arenahub.database.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.StatusReserva;

import jakarta.persistence.LockModeType;

public interface IReservaRepository extends JpaRepository<Reserva, Long> {

    List<Reserva> findByDataAndSituacao(LocalDate data, StatusReserva situacao);

    List<Reserva> findBySituacaoOrderByDataAscHoraInicioAsc(StatusReserva situacao);

    List<Reserva> findByIdQuadraAndDataAndSituacao(Quadra quadra, LocalDate data, StatusReserva situacao);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Reserva> findComBloqueioByIdReserva(long idReserva);
}
