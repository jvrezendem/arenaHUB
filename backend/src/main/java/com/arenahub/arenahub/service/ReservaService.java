package com.arenahub.arenahub.service;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;
import java.util.stream.Collectors;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.arenahub.arenahub.database.models.Cliente;
import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.database.models.Quadra;
import com.arenahub.arenahub.database.models.Reserva;
import com.arenahub.arenahub.database.models.enums.EtiquetaReserva;
import com.arenahub.arenahub.database.models.enums.SituacaoHorario;
import com.arenahub.arenahub.database.models.enums.StatusReserva;
import com.arenahub.arenahub.database.models.enums.TipoCliente;
import com.arenahub.arenahub.database.repository.IClienteRepository;
import com.arenahub.arenahub.database.repository.IQuadraRepository;
import com.arenahub.arenahub.database.repository.IReservaRepository;
import com.arenahub.arenahub.dto.request.ReservaRequestDto;
import com.arenahub.arenahub.dto.request.ReservaUpdateRequestDto;
import com.arenahub.arenahub.dto.response.DisponibilidadeResponseDto;
import com.arenahub.arenahub.dto.response.HorarioResponseDto;
import com.arenahub.arenahub.dto.response.QuadraDisponibilidadeResponseDto;
import com.arenahub.arenahub.dto.response.ReservaResponseDto;
import com.arenahub.arenahub.exception.DataPassadaException;
import com.arenahub.arenahub.exception.HorarioForaDoFuncionamentoException;
import com.arenahub.arenahub.exception.HorarioOcupadoException;
import com.arenahub.arenahub.exception.HorarioPassadoException;
import com.arenahub.arenahub.exception.QuadraNaoEncontradaException;
import com.arenahub.arenahub.exception.ReservaNaoAlteravelException;
import com.arenahub.arenahub.exception.ReservaNaoCancelavelException;
import com.arenahub.arenahub.exception.ReservaNaoEncontradaException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReservaService {

    private static final int DURACAO_EM_MINUTOS = 60;
    private static final int SEGUNDOS_POR_MINUTO = 60;
    private static final Sort ORDEM_DO_HISTORICO = Sort.by(Sort.Direction.DESC, "data", "horaInicio");

    private final IQuadraRepository quadraRepository;
    private final IReservaRepository reservaRepository;
    private final IClienteRepository clienteRepository;
    private final Clock clock;

    public DisponibilidadeResponseDto consultarDisponibilidade(LocalDate dataSolicitada) {
        LocalDateTime agora = LocalDateTime.now(clock);
        LocalDate hoje = agora.toLocalDate();
        LocalDate data = dataSolicitada == null ? hoje : dataSolicitada;

        if (data.isBefore(hoje)) {
            throw new DataPassadaException();
        }

        List<Reserva> reservas = reservaRepository.findByDataAndSituacao(data, StatusReserva.ATIVA);
        Map<Long, List<Reserva>> reservasPorQuadra = reservas.stream()
                .collect(Collectors.groupingBy(reserva -> reserva.getIdQuadra().getIdQuadra()));
        List<QuadraDisponibilidadeResponseDto> quadras = quadraRepository.findByAtivaTrueOrderByIdQuadraAsc()
                .stream()
                .map(quadra -> montarQuadra(
                        quadra,
                        data,
                        reservasPorQuadra.getOrDefault(quadra.getIdQuadra(), List.of()),
                        agora))
                .toList();

        return new DisponibilidadeResponseDto(data, hoje, quadras);
    }

    public List<ReservaResponseDto> getAllReserva(boolean historico) {
        List<Reserva> reservas = historico
                ? reservaRepository.findAll(ORDEM_DO_HISTORICO)
                : reservaRepository.findBySituacaoOrderByDataAscHoraInicioAsc(StatusReserva.ATIVA);

        return reservas.stream()
                .map(this::toDto)
                .filter(reserva -> historico != (reserva.etiqueta() == EtiquetaReserva.ATIVA))
                .toList();
    }

    public ReservaResponseDto getReservaById(long idReserva) {
        return reservaRepository.findById(idReserva)
                .map(this::toDto)
                .orElseThrow(() -> new ReservaNaoEncontradaException(idReserva));
    }

    @Transactional
    public ReservaResponseDto createReserva(ReservaRequestDto requestDto, Gestor gestor) {
        Quadra quadra = buscarQuadraAtivaParaReservar(requestDto.idQuadra());
        validarHorario(quadra, requestDto.data(), requestDto.horaInicio(), null);

        Reserva reserva = reservaRepository.save(Reserva.builder()
                .idQuadra(quadra)
                .idCliente(buscarOuCriarCliente(requestDto.nomeCliente()))
                .idGestor(gestor)
                .data(requestDto.data())
                .horaInicio(requestDto.horaInicio())
                .horaFim(requestDto.horaInicio().plusMinutes(DURACAO_EM_MINUTOS))
                .situacao(StatusReserva.ATIVA)
                .build());

        return toDto(reserva);
    }

    @Transactional
    public ReservaResponseDto updateReserva(ReservaUpdateRequestDto requestDto, long idReserva) {
        Reserva reserva = reservaRepository.findComBloqueioByIdReserva(idReserva)
                .orElseThrow(() -> new ReservaNaoEncontradaException(idReserva));

        if (etiquetar(reserva) != EtiquetaReserva.ATIVA) {
            throw new ReservaNaoAlteravelException();
        }

        if (mantemHorario(reserva, requestDto)) {
            return toDto(reserva);
        }

        Quadra quadra = buscarQuadraAtivaParaReservar(requestDto.idQuadra());
        validarHorario(quadra, requestDto.data(), requestDto.horaInicio(), reserva);

        reserva.setIdQuadra(quadra);
        reserva.setData(requestDto.data());
        reserva.setHoraInicio(requestDto.horaInicio());
        reserva.setHoraFim(requestDto.horaInicio().plusMinutes(DURACAO_EM_MINUTOS));
        reserva.setAlteradaEm(LocalDateTime.now(clock));

        return toDto(reservaRepository.save(reserva));
    }

    @Transactional
    public void cancelReserva(long idReserva) {
        Reserva reserva = reservaRepository.findComBloqueioByIdReserva(idReserva)
                .orElseThrow(() -> new ReservaNaoEncontradaException(idReserva));

        if (etiquetar(reserva) != EtiquetaReserva.ATIVA) {
            throw new ReservaNaoCancelavelException();
        }

        reserva.setSituacao(StatusReserva.CANCELADA);
        reserva.setCanceladaEm(LocalDateTime.now(clock));
        reservaRepository.save(reserva);
    }

    private boolean mantemHorario(Reserva reserva, ReservaUpdateRequestDto requestDto) {
        return reserva.getIdQuadra().getIdQuadra() == requestDto.idQuadra()
                && reserva.getData().equals(requestDto.data())
                && reserva.getHoraInicio().equals(requestDto.horaInicio());
    }

    private Quadra buscarQuadraAtivaParaReservar(long idQuadra) {
        return quadraRepository.findComBloqueioByIdQuadra(idQuadra)
                .filter(Quadra::isAtiva)
                .orElseThrow(() -> new QuadraNaoEncontradaException(idQuadra));
    }

    private void validarHorario(Quadra quadra, LocalDate data, LocalTime inicio, Reserva reservaIgnorada) {
        if (!listarInicios(quadra).contains(inicio)) {
            throw new HorarioForaDoFuncionamentoException();
        }

        if (LocalDateTime.of(data, inicio).isBefore(LocalDateTime.now(clock))) {
            throw new HorarioPassadoException();
        }

        List<Reserva> reservas = reservaRepository
                .findByIdQuadraAndDataAndSituacao(quadra, data, StatusReserva.ATIVA).stream()
                .filter(reserva -> reservaIgnorada == null
                        || reserva.getIdReserva() != reservaIgnorada.getIdReserva())
                .toList();

        if (estaOcupado(reservas, inicio)) {
            throw new HorarioOcupadoException();
        }
    }

    private Cliente buscarOuCriarCliente(String nomeInformado) {
        String nome = nomeInformado.strip().replaceAll("\\s+", " ");

        return clienteRepository.findByNomeIgnoreCaseOrderByTipo(nome).stream()
                .findFirst()
                .orElseGet(() -> clienteRepository.save(Cliente.builder()
                        .nome(nome)
                        .tipo(TipoCliente.AVULSO)
                        .build()));
    }

    private ReservaResponseDto toDto(Reserva reserva) {
        return new ReservaResponseDto(
                reserva.getIdReserva(),
                reserva.getIdQuadra().getIdQuadra(),
                reserva.getIdQuadra().getNome(),
                reserva.getData(),
                reserva.getHoraInicio(),
                reserva.getHoraFim(),
                reserva.getIdCliente().getNome(),
                reserva.getSituacao(),
                etiquetar(reserva),
                reserva.getIdGestor().getNome(),
                reserva.getCriadaEm(),
                reserva.getCanceladaEm());
    }

    private EtiquetaReserva etiquetar(Reserva reserva) {
        if (reserva.getSituacao() == StatusReserva.CANCELADA) {
            return EtiquetaReserva.CANCELADA;
        }

        boolean terminou = !LocalDateTime.of(reserva.getData(), reserva.getHoraFim())
                .isAfter(LocalDateTime.now(clock));

        return terminou ? EtiquetaReserva.CONCLUIDA : EtiquetaReserva.ATIVA;
    }

    private QuadraDisponibilidadeResponseDto montarQuadra(Quadra quadra, LocalDate data,
            List<Reserva> reservasDaQuadra,
            LocalDateTime agora) {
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
        boolean ocupado = estaOcupado(reservas, inicio);
        boolean passado = LocalDateTime.of(data, inicio).isBefore(agora);

        return new HorarioResponseDto(
                inicio,
                inicio.plusMinutes(DURACAO_EM_MINUTOS),
                ocupado ? SituacaoHorario.OCUPADO : SituacaoHorario.LIVRE,
                !ocupado && !passado);
    }

    private boolean estaOcupado(List<Reserva> reservas, LocalTime inicio) {
        LocalTime fim = inicio.plusMinutes(DURACAO_EM_MINUTOS);

        return reservas.stream().anyMatch(
                reserva -> reserva.getHoraInicio().isBefore(fim) && reserva.getHoraFim().isAfter(inicio));
    }
}
