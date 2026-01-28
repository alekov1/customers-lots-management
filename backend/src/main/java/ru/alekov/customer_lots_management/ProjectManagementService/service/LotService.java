package ru.alekov.customer_lots_management.ProjectManagementService.service;

import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.CreateLotRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.LotResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.UpdateLotRequestDto;

import java.util.List;

public interface LotService {

    LotResponseDto createLot(CreateLotRequestDto requestDto);
    LotResponseDto getLot(Long lotId);
    List<LotResponseDto> getAllLots();
    LotResponseDto updateLot(Long lotId, UpdateLotRequestDto requestDto);
    void deleteLot(Long lotId);
    List<LotResponseDto> getLotsByCustomer(String customerCode);

}
