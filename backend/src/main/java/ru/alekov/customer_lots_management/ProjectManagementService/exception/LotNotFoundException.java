package ru.alekov.customer_lots_management.ProjectManagementService.exception;

public class LotNotFoundException extends RuntimeException {
    public LotNotFoundException(String message) {
        super(message);
    }
}
