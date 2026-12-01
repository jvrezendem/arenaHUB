package com.arenahub.arenahub.exception;

public class ReservaNaoAlteravelException extends RuntimeException {
    public ReservaNaoAlteravelException() {
        super("Somente reservas ativas podem ser alteradas.");
    }
}
