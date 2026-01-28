package ru.alekov.customer_lots_management.ProjectManagementService.dto.customer;

public record UpdateCustomerRequestDto(
        String customerName,
        String customerInn,
        String customerKpp,
        String customerLegalAddress,
        String customerPostalAddress,
        String customerEmail,
        String customerCodeMain,
        Boolean isOrganization,
        Boolean isPerson
) {
}
