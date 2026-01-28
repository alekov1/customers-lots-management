package ru.alekov.customer_lots_management.ProjectManagementService.dto.customer;

import lombok.Builder;

@Builder
public record CustomerResponseDto(
        String customerCode,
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
