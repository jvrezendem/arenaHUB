package com.arenahub.arenahub.service;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.IntStream;

import org.springframework.stereotype.Service;

import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.SituacaoHorario;
import com.arenahub.arenahub.database.models.enums.StatusReserva;
import com.arenahub.arenahub.database.repository.IQuadraRepository;
import com.arenahub.arenahub.database.repository.IReservaRepository;
import com.arenahub.arenahub.dto.response.DisponibilidadeResponseDto;
import com.arenahub.arenahub.dto.response.HorarioResponseDto;
import com.arenahub.arenahub.dto.response.QuadraDisponibilidadeResponseDto;
import com.arenahub.arenahub.exception.DataPassadaException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReservaService {

    private static final int DURACAO_EM_MINUTOS = 60;
    private static final int SEGUNDOS_POR_MINUTO = 60;

    private final IQuadraRepository quadraRepository;
    private final IReservaRepository reservaRepository;
    private final Clock clock;

    public DisponibilidadeResponseDto consultarDisponibilidade(LocalDate dataSolicitada) {
        LocalDateTime agora = LocalDateTime.now(clock);
        LocalDate hoje = agora.toLocalDate();
        LocalDate data = dataSolicitada == null ? hoje : dataSolicitada;

        if (data.isBefore(hoje)) {
            throw new DataPassadaException();
        }

        List<Reserva> reservas = reservaRepository.findByDataAndSituacao(data, StatusReserva.ATIVA);
        List<QuadraDisponibilidadeResponseDto> quadras = quadraRepository.findByAtivaTrueOrderByIdQuadraAsc()
                .stream()
                .map(quadra -> montarQuadra(quadra, data, reservas, agora))
                .toList();

        return new DisponibilidadeResponseDto(data, hoje, quadras);
    }

    private QuadraDisponibilidadeResponseDto montarQuadra(Quadra quadra, LocalDate data, List<Reserva> reservas,
            LocalDateTime agora) {
        List<Reserva> reservasDaQuadra = reservas.stream()
                .filter(reserva -> reserva.getIdQuadra().getIdQuadra() == quadra.getIdQuadra())
                .toList();

        List<HorarioResponseDto> horarios = listarInicios(quadra).stream()
                .map(inicio -> montarHorario(data, inicio, reservasDaQuadra, agora))
                .toList();

        return new QuadraDisponibilidadeResponseDto(quadra.getIdQuadra(), quadra.getNome(), horarios);
    }

    private List<LocalTime> listarInicios(Quadra quadra) {
        int abertura = emMinutos(quadra.getHoraAbertura());
        int fechamento = emMinutos(quadra.getHoraFechamento());

        return IntStream.iterate(abertura,
                minuto -> minuto + DURACAO_EM_MINUTOS <= fechamento,
                minuto -> minuto + DURACAO_EM_MINUTOS)
                .mapToObj(minuto -> LocalTime.ofSecondOfDay((long) minuto * SEGUNDOS_POR_MINUTO))
                .toList();
    }

    private int emMinutos(LocalTime horario) {
        return horario.toSecondOfDay() / SEGUNDOS_POR_MINUTO;
    }

    private HorarioResponseDto montarHorario(LocalDate data, LocalTime inicio, List<Reserva> reservas,
            LocalDateTime agora) {
        LocalTime fim = inicio.plusMinutes(DURACAO_EM_MINUTOS);
        boolean ocupado = reservas.stream().anyMatch(reserva -> sobrepoe(reserva, inicio, fim));
        boolean passado = LocalDateTime.of(data, inicio).isBefore(agora);

        return new HorarioResponseDto(
                inicio,
                fim,
                ocupado ? SituacaoHorario.OCUPADO : SituacaoHorario.LIVRE,
                !ocupado && !passado);
    }

    private boolean sobrepoe(Reserva reserva, LocalTime inicio, LocalTime fim) {
        return reserva.getHoraInicio().isBefore(fim) && reserva.getHoraFim().isAfter(inicio);
    }
}
