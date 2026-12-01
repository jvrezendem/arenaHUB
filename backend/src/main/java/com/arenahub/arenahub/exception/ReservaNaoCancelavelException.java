package com.arenahub.arenahub.exception;

public class ReservaNaoCancelavelException extends RuntimeException {
    public ReservaNaoCancelavelException() {
        super("Somente reservas ativas podem ser canceladas.");
    }
}
