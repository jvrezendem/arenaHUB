package com.arenahub.arenahub.exception;

public class ReservaNaoEncontradaException extends RuntimeException {
    public ReservaNaoEncontradaException(long idReserva) {
        super("Reserva com ID " + idReserva + " não encontrada!");
    }
}
