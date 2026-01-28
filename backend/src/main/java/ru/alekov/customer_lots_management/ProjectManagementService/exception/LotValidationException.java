package ru.alekov.customer_lots_management.ProjectManagementService.exception;

public class LotValidationException extends RuntimeException {
    public LotValidationException(String message) {
        super(message);
    }
}
