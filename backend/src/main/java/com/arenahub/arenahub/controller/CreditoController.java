package com.arenahub.arenahub.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arenahub.arenahub.dto.response.AlunoCreditosResponseDto;
import com.arenahub.arenahub.dto.response.AlunoResumoResponseDto;
import com.arenahub.arenahub.service.CreditoService;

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
}
