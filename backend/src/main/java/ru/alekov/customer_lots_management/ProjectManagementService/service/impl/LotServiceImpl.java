package ru.alekov.customer_lots_management.ProjectManagementService.service.impl;

import lombok.RequiredArgsConstructor;
import org.jooq.DSLContext;
import org.jooq.Field;
import org.jooq.UpdateSetFirstStep;
import org.jooq.UpdateSetMoreStep;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.CreateLotRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.LotResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.lot.UpdateLotRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.exception.CustomerNotFoundException;
import ru.alekov.customer_lots_management.ProjectManagementService.exception.LotNotFoundException;
import ru.alekov.customer_lots_management.ProjectManagementService.exception.LotValidationException;
import ru.alekov.customer_lots_management.ProjectManagementService.service.LotService;
import ru.alekov.customerlots.generated.tables.records.LotRecord;

import java.math.BigDecimal;
import java.util.*;


import static ru.alekov.customerlots.generated.Tables.LOT;
import static ru.alekov.customerlots.generated.tables.Customer.CUSTOMER;

@Service
@RequiredArgsConstructor
public class LotServiceImpl implements LotService {

    private final DSLContext dsl;

    private static final Set<String> VALID_CURRENCY_CODES = Set.of("RUB", "USD", "EUR");
    private static final Set<String> VALID_NDS_RATES = Set.of("Без НДС", "18%", "20%");


    @Override
    public LotResponseDto createLot(CreateLotRequestDto requestDto) {

        boolean customerExists = dsl.fetchExists(
                dsl.selectFrom(CUSTOMER)
                        .where(CUSTOMER.CUSTOMER_CODE.eq(requestDto.customerCode()))
        );

        if (!customerExists) {
            throw new CustomerNotFoundException("Customer с кодом " + requestDto.customerCode() + " не найден");
        }

        if (requestDto.price().compareTo(BigDecimal.ZERO) < 0) {
            throw new LotValidationException("Цена не может быть отрицательной");
        }

        LotResponseDto lotResponseDto = Objects.requireNonNull(dsl.insertInto(LOT)
                    .set(LOT.LOT_NAME, requestDto.lotName())
                    .set(LOT.CUSTOMER_CODE, requestDto.customerCode())
                    .set(LOT.PRICE, requestDto.price())
                    .set(LOT.CURRENCY_CODE, requestDto.currencyCode())
                    .set(LOT.NDS_RATE, requestDto.ndsRate())
                    .set(LOT.PLACE_DELIVERY, requestDto.placeDelivery())
                    .set(LOT.DATE_DELIVERY, requestDto.dateDelivery())
                    .returningResult(LOT.LOT_ID, LOT.LOT_NAME, LOT.CUSTOMER_CODE, LOT.PRICE,
                            LOT.CURRENCY_CODE, LOT.NDS_RATE, LOT.PLACE_DELIVERY, LOT.DATE_DELIVERY)
                    .fetchOne())
                .map(this::mapToDto);
            return lotResponseDto;
        }

    @Override
    public LotResponseDto getLot(Long lotId) {
        var record = dsl.select(
                        LOT.LOT_ID,
                        LOT.LOT_NAME,
                        LOT.CUSTOMER_CODE,
                        LOT.PRICE,
                        LOT.CURRENCY_CODE,
                        LOT.NDS_RATE,
                        LOT.PLACE_DELIVERY,
                        LOT.DATE_DELIVERY
                )
                .from(LOT)
                .where(LOT.LOT_ID.eq(lotId))
                .fetchOne();

        if (record == null) {
            throw new LotNotFoundException("Lot с ID " + lotId + " не найден");
        }

        return mapToDto(record);
    }

    @Override
    public List<LotResponseDto> getAllLots() {
        return dsl.select(
                        LOT.LOT_ID,
                        LOT.LOT_NAME,
                        LOT.CUSTOMER_CODE,
                        LOT.PRICE,
                        LOT.CURRENCY_CODE,
                        LOT.NDS_RATE,
                        LOT.PLACE_DELIVERY,
                        LOT.DATE_DELIVERY
                )
                .from(LOT)
                .orderBy(LOT.DATE_DELIVERY.desc())
                .fetch()
                .map(this::mapToDto);
    }

    @Override
    @Transactional
    public LotResponseDto updateLot(Long lotId, UpdateLotRequestDto requestDto) {
        boolean lotExists = dsl.fetchExists(
                dsl.selectFrom(LOT)
                        .where(LOT.LOT_ID.eq(lotId))
        );

        if (!lotExists) {
            throw new LotNotFoundException("Lot с ID " + lotId + " не найден");
        }

        validateUpdateRequest(requestDto);

        if (requestDto.customerCode() != null && !requestDto.customerCode().isBlank()) {
            boolean customerExists = dsl.fetchExists(
                    dsl.selectFrom(CUSTOMER)
                            .where(CUSTOMER.CUSTOMER_CODE.eq(requestDto.customerCode()))
            );

            if (!customerExists) {
                throw new CustomerNotFoundException("Customer с кодом " + requestDto.customerCode() + " не найден");
            }
        }

        if (requestDto.price() != null && requestDto.price().compareTo(BigDecimal.ZERO) < 0) {
            throw new LotValidationException("Цена не может быть отрицательной");
        }

        Map<Field<?>, Object> fieldsToUpdate = new HashMap<>();

        if (requestDto.lotName() != null) {
            fieldsToUpdate.put(LOT.LOT_NAME, requestDto.lotName());
        }

        if (requestDto.customerCode() != null) {
            fieldsToUpdate.put(LOT.CUSTOMER_CODE, requestDto.customerCode());
        }

        if (requestDto.price() != null) {
            fieldsToUpdate.put(LOT.PRICE, requestDto.price());
        }

        if (requestDto.currencyCode() != null) {
            fieldsToUpdate.put(LOT.CURRENCY_CODE, requestDto.currencyCode());
        }

        if (requestDto.ndsRate() != null) {
            fieldsToUpdate.put(LOT.NDS_RATE, requestDto.ndsRate());
        }

        if (requestDto.placeDelivery() != null) {
            fieldsToUpdate.put(LOT.PLACE_DELIVERY, requestDto.placeDelivery());
        }

        if (requestDto.dateDelivery() != null) {
            fieldsToUpdate.put(LOT.DATE_DELIVERY, requestDto.dateDelivery());
        }

        if (fieldsToUpdate.isEmpty()) {
            return getLot(lotId);
        }

        UpdateSetFirstStep<LotRecord> updateStep = dsl.update(LOT);
        UpdateSetMoreStep<LotRecord> moreStep = null;

        Iterator<Map.Entry<Field<?>, Object>> iterator = fieldsToUpdate.entrySet().iterator();

        if (iterator.hasNext()) {
            Map.Entry<Field<?>, Object> firstEntry = iterator.next();
            moreStep = updateStep.set((Field<Object>) firstEntry.getKey(), firstEntry.getValue());
        }

        while (iterator.hasNext()) {
            Map.Entry<Field<?>, Object> entry = iterator.next();
            moreStep = moreStep.set((Field<Object>) entry.getKey(), entry.getValue());
        }

        if (moreStep != null) {
            int updatedCount = moreStep
                    .where(LOT.LOT_ID.eq(lotId))
                    .execute();

            if (updatedCount == 0) {
                throw new LotNotFoundException("Не удалось обновить lot с ID " + lotId);
            }
        }

        return getLot(lotId);
    }

    @Override
    @Transactional
    public void deleteLot(Long lotId) {
        // Проверяем существование lot
        boolean lotExists = dsl.fetchExists(
                dsl.selectFrom(LOT)
                        .where(LOT.LOT_ID.eq(lotId))
        );

        if (!lotExists) {
            throw new LotNotFoundException("Lot с ID " + lotId + " не найден");
        }

        // Удаляем lot
        int deletedCount = dsl.deleteFrom(LOT)
                .where(LOT.LOT_ID.eq(lotId))
                .execute();

        if (deletedCount == 0) {
            throw new LotNotFoundException("Не удалось удалить lot с ID " + lotId);
        }
    }

    @Override
    public List<LotResponseDto> getLotsByCustomer(String customerCode) {

        boolean customerExists = dsl.fetchExists(
                dsl.selectFrom(CUSTOMER)
                        .where(CUSTOMER.CUSTOMER_CODE.eq(customerCode))
        );

        if (!customerExists) {
            throw new CustomerNotFoundException("Customer с кодом " + customerCode + " не найден");
        }

        return dsl.select(
                        LOT.LOT_ID,
                        LOT.LOT_NAME,
                        LOT.CUSTOMER_CODE,
                        LOT.PRICE,
                        LOT.CURRENCY_CODE,
                        LOT.NDS_RATE,
                        LOT.PLACE_DELIVERY,
                        LOT.DATE_DELIVERY
                )
                .from(LOT)
                .where(LOT.CUSTOMER_CODE.eq(customerCode))
                .orderBy(LOT.DATE_DELIVERY.desc())
                .fetch()
                .map(this::mapToDto);
    }

    private void validateLotRequest(CreateLotRequestDto requestDto) {
        if (requestDto.lotName() == null || requestDto.lotName().isBlank()) {
            throw new LotValidationException("Название лота не может быть пустым");
        }

        if (requestDto.customerCode() == null || requestDto.customerCode().isBlank()) {
            throw new LotValidationException("Код customer не может быть пустым");
        }

        if (requestDto.price() == null) {
            throw new LotValidationException("Цена не может быть пустой");
        }

        if (requestDto.currencyCode() == null || !VALID_CURRENCY_CODES.contains(requestDto.currencyCode())) {
            throw new LotValidationException("Неверный код валюты. Допустимые значения: RUB, USD, EUR");
        }

        if (requestDto.ndsRate() == null || !VALID_NDS_RATES.contains(requestDto.ndsRate())) {
            throw new LotValidationException("Неверная ставка НДС. Допустимые значения: 'Без НДС', '18%', '20%'");
        }
    }

    private void validateUpdateRequest(UpdateLotRequestDto requestDto) {
        if (requestDto.currencyCode() != null && !VALID_CURRENCY_CODES.contains(requestDto.currencyCode())) {
            throw new LotValidationException("Неверный код валюты. Допустимые значения: RUB, USD, EUR");
        }

        if (requestDto.ndsRate() != null && !VALID_NDS_RATES.contains(requestDto.ndsRate())) {
            throw new LotValidationException("Неверная ставка НДС. Допустимые значения: 'Без НДС', '18%', '20%'");
        }
    }

    private LotResponseDto mapToDto(org.jooq.Record record) {
        return LotResponseDto.builder()
                .lotId(record.get(LOT.LOT_ID))
                .lotName(record.get(LOT.LOT_NAME))
                .customerCode(record.get(LOT.CUSTOMER_CODE))
                .price(record.get(LOT.PRICE))
                .currencyCode(record.get(LOT.CURRENCY_CODE))
                .ndsRate(record.get(LOT.NDS_RATE))
                .placeDelivery(record.get(LOT.PLACE_DELIVERY))
                .dateDelivery(record.get(LOT.DATE_DELIVERY))
                .build();
    }
}
