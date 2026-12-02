package com.arenahub.arenahub.exception;

public class AlunoNaoEncontradoException extends RuntimeException{
    public AlunoNaoEncontradoException(long idCliente) {
        super("Aluno com ID " + idCliente + " não encontrado!");
    }
}
