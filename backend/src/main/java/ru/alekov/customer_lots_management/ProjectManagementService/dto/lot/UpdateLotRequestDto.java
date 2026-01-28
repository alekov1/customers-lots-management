package ru.alekov.customer_lots_management.ProjectManagementService.dto.lot;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record UpdateLotRequestDto(
        String lotName,
        String customerCode,
        BigDecimal price,
        String currencyCode,
        String ndsRate,
        String placeDelivery,
        LocalDateTime dateDelivery
) {
}
