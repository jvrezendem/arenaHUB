package com.arenahub.arenahub.database.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.StatusReserva;

public interface IReservaRepository extends JpaRepository<Reserva, Long> {

    List<Reserva> findByDataAndSituacao(LocalDate data, StatusReserva situacao);

    List<Reserva> findBySituacaoOrderByDataAscHoraInicioAsc(StatusReserva situacao);

    List<Reserva> findByIdQuadraAndDataAndSituacao(Quadra quadra, LocalDate data, StatusReserva situacao);
}
