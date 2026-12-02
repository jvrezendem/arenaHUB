package com.arenahub.arenahub.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arenahub.arenahub.database.models.Gestor;
import com.arenahub.arenahub.dto.request.DarBaixaRequestDto;
import com.arenahub.arenahub.dto.request.LiberarCreditoRequestDto;
import com.arenahub.arenahub.dto.response.AlunoCreditosResponseDto;
import com.arenahub.arenahub.dto.response.AlunoResumoResponseDto;
import com.arenahub.arenahub.dto.response.MovimentacaoCreditoResponseDto;
import com.arenahub.arenahub.service.CreditoService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;


@RestController 
@RequiredArgsConstructor 
@RequestMapping("/v1/credito")
public class CreditoController {
    private final CreditoService creditoService;

    @GetMapping("/alunos")
    public ResponseEntity<List<AlunoResumoResponseDto>> listarAlunos(){
        return new ResponseEntity<>(creditoService.listarAlunos(), HttpStatus.OK);
    }

    @GetMapping("/alunos/{idCliente}")
    public ResponseEntity<AlunoCreditosResponseDto> consultarCreditos(@PathVariable long idCliente) {
        return new ResponseEntity<>(creditoService.consultarCreditos(idCliente), HttpStatus.OK);
    }

    @PostMapping("/alunos/{idCliente}/liberacoes")
    public ResponseEntity<MovimentacaoCreditoResponseDto> liberarCredito(
            @PathVariable long idCliente,
            @RequestBody @Valid LiberarCreditoRequestDto requestDto,
            @AuthenticationPrincipal Gestor gestor) {
        return new ResponseEntity<>(
                creditoService.liberarCredito(idCliente, requestDto, gestor),
                HttpStatus.CREATED);
    }

    @PostMapping("/alunos/{idCliente}/baixas")
    public ResponseEntity<MovimentacaoCreditoResponseDto> darBaixa(
            @PathVariable long idCliente,
            @RequestBody @Valid DarBaixaRequestDto requestDto,
            @AuthenticationPrincipal Gestor gestor) {
        return new ResponseEntity<>(
                creditoService.darBaixa(idCliente, requestDto, gestor),
                HttpStatus.CREATED);
    }
}
