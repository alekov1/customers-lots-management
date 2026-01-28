package ru.alekov.customer_lots_management.ProjectManagementService.service.impl;

import lombok.RequiredArgsConstructor;
import org.jooq.DSLContext;
import org.jooq.Field;
import org.jooq.UpdateSetMoreStep;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CreateCustomerRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.CustomerResponseDto;
import ru.alekov.customer_lots_management.ProjectManagementService.dto.customer.UpdateCustomerRequestDto;
import ru.alekov.customer_lots_management.ProjectManagementService.exception.CustomerNotFoundException;
import ru.alekov.customer_lots_management.ProjectManagementService.service.CustomerService;

import java.util.*;

import static ru.alekov.customerlots.generated.tables.Customer.CUSTOMER;


@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final DSLContext dsl;

    @Override
    @Transactional
    public CustomerResponseDto createCustomer(CreateCustomerRequestDto requestDto) {

        String customerCodeMain;
        if (requestDto.customerCodeMain() != null) {
            customerCodeMain = dsl.select(CUSTOMER.CUSTOMER_CODE)
                    .from(CUSTOMER)
                    .where(CUSTOMER.CUSTOMER_CODE.eq(requestDto.customerCodeMain()))
                    .fetchOne(CUSTOMER.CUSTOMER_CODE);

            if (customerCodeMain == null) {
                throw new CustomerNotFoundException(
                        "Предыдущий customer с кодом " + requestDto.customerCodeMain() + " не найден"
                );
            }
        }

        CustomerResponseDto customerResponseDto = Objects.requireNonNull(dsl.insertInto(CUSTOMER)
                        .set(CUSTOMER.CUSTOMER_CODE, UUID.randomUUID().toString())
                        .set(CUSTOMER.CUSTOMER_NAME, requestDto.customerName())
                        .set(CUSTOMER.CUSTOMER_INN, requestDto.customerInn())
                        .set(CUSTOMER.CUSTOMER_KPP, requestDto.customerKpp())
                        .set(CUSTOMER.CUSTOMER_LEGAL_ADDRESS, requestDto.customerLegalAddress())
                        .set(CUSTOMER.CUSTOMER_POSTAL_ADDRESS, requestDto.customerPostalAddress())
                        .set(CUSTOMER.CUSTOMER_EMAIL, requestDto.customerEmail())
                        .set(CUSTOMER.CUSTOMER_CODE_MAIN, requestDto.customerCodeMain())
                        .set(CUSTOMER.IS_ORGANIZATION, requestDto.isOrganization())
                        .set(CUSTOMER.IS_PERSON, requestDto.isPerson())
                        .returningResult(CUSTOMER.CUSTOMER_CODE, CUSTOMER.CUSTOMER_NAME, CUSTOMER.CUSTOMER_INN,
                                CUSTOMER.CUSTOMER_KPP, CUSTOMER.CUSTOMER_LEGAL_ADDRESS, CUSTOMER.CUSTOMER_POSTAL_ADDRESS,
                                CUSTOMER.CUSTOMER_EMAIL, CUSTOMER.CUSTOMER_CODE_MAIN, CUSTOMER.IS_ORGANIZATION, CUSTOMER.IS_PERSON)
                        .fetchOne())
                .map(record ->
                            CustomerResponseDto.builder()
                                    .customerCode(record.getValue(CUSTOMER.CUSTOMER_CODE))
                                    .customerName(record.getValue(CUSTOMER.CUSTOMER_NAME))
                                    .customerInn(record.getValue(CUSTOMER.CUSTOMER_INN))
                                    .customerKpp(record.getValue(CUSTOMER.CUSTOMER_KPP))
                                    .customerLegalAddress(record.getValue(CUSTOMER.CUSTOMER_LEGAL_ADDRESS))
                                    .customerPostalAddress(record.getValue(CUSTOMER.CUSTOMER_POSTAL_ADDRESS))
                                    .customerEmail(record.getValue(CUSTOMER.CUSTOMER_EMAIL))
                                    .customerCodeMain(record.getValue(CUSTOMER.CUSTOMER_CODE_MAIN))
                                    .isOrganization(record.getValue(CUSTOMER.IS_ORGANIZATION))
                                    .isPerson(record.getValue(CUSTOMER.IS_PERSON))
                                    .build()
                );
        return customerResponseDto;
    }

    @Override
    public CustomerResponseDto getCustomer(String customerCode) {
        var record = dsl.select(
                        CUSTOMER.CUSTOMER_CODE,
                        CUSTOMER.CUSTOMER_NAME,
                        CUSTOMER.CUSTOMER_INN,
                        CUSTOMER.CUSTOMER_KPP,
                        CUSTOMER.CUSTOMER_LEGAL_ADDRESS,
                        CUSTOMER.CUSTOMER_POSTAL_ADDRESS,
                        CUSTOMER.CUSTOMER_EMAIL,
                        CUSTOMER.CUSTOMER_CODE_MAIN,
                        CUSTOMER.IS_ORGANIZATION,
                        CUSTOMER.IS_PERSON
                )
                .from(CUSTOMER)
                .where(CUSTOMER.CUSTOMER_CODE.eq(customerCode))
                .fetchOne();

        if (record == null) {
            throw new CustomerNotFoundException("Customer с кодом " + customerCode + " не найден");
        }

        return CustomerResponseDto.builder()
                .customerCode(record.getValue(CUSTOMER.CUSTOMER_CODE))
                .customerName(record.getValue(CUSTOMER.CUSTOMER_NAME))
                .customerInn(record.getValue(CUSTOMER.CUSTOMER_INN))
                .customerKpp(record.getValue(CUSTOMER.CUSTOMER_KPP))
                .customerLegalAddress(record.getValue(CUSTOMER.CUSTOMER_LEGAL_ADDRESS))
                .customerPostalAddress(record.getValue(CUSTOMER.CUSTOMER_POSTAL_ADDRESS))
                .customerEmail(record.getValue(CUSTOMER.CUSTOMER_EMAIL))
                .customerCodeMain(record.getValue(CUSTOMER.CUSTOMER_CODE_MAIN))
                .isOrganization(record.getValue(CUSTOMER.IS_ORGANIZATION))
                .isPerson(record.getValue(CUSTOMER.IS_PERSON))
                .build();
    }

    @Override
    public List<CustomerResponseDto> getAllCustomers() {
        return dsl.select(
                        CUSTOMER.CUSTOMER_CODE,
                        CUSTOMER.CUSTOMER_NAME,
                        CUSTOMER.CUSTOMER_INN,
                        CUSTOMER.CUSTOMER_KPP,
                        CUSTOMER.CUSTOMER_LEGAL_ADDRESS,
                        CUSTOMER.CUSTOMER_POSTAL_ADDRESS,
                        CUSTOMER.CUSTOMER_EMAIL,
                        CUSTOMER.CUSTOMER_CODE_MAIN,
                        CUSTOMER.IS_ORGANIZATION,
                        CUSTOMER.IS_PERSON
                )
                .from(CUSTOMER)
                .fetch()
                .map(record -> CustomerResponseDto.builder()
                        .customerCode(record.getValue(CUSTOMER.CUSTOMER_CODE))
                        .customerName(record.getValue(CUSTOMER.CUSTOMER_NAME))
                        .customerInn(record.getValue(CUSTOMER.CUSTOMER_INN))
                        .customerKpp(record.getValue(CUSTOMER.CUSTOMER_KPP))
                        .customerLegalAddress(record.getValue(CUSTOMER.CUSTOMER_LEGAL_ADDRESS))
                        .customerPostalAddress(record.getValue(CUSTOMER.CUSTOMER_POSTAL_ADDRESS))
                        .customerEmail(record.getValue(CUSTOMER.CUSTOMER_EMAIL))
                        .customerCodeMain(record.getValue(CUSTOMER.CUSTOMER_CODE_MAIN))
                        .isOrganization(record.getValue(CUSTOMER.IS_ORGANIZATION))
                        .isPerson(record.getValue(CUSTOMER.IS_PERSON))
                        .build()
                );
    }

    @Override
    @Transactional
    public CustomerResponseDto updateCustomer(String customerCode, UpdateCustomerRequestDto requestDto) {
        boolean customerExists = dsl.fetchExists(
                dsl.selectFrom(CUSTOMER)
                        .where(CUSTOMER.CUSTOMER_CODE.eq(customerCode))
        );

        if (!customerExists) {
            throw new CustomerNotFoundException("Customer с кодом " + customerCode + " не найден");
        }

        if (requestDto.customerCodeMain() != null && !requestDto.customerCodeMain().isBlank()) {
            boolean mainCustomerExists = dsl.fetchExists(
                    dsl.selectFrom(CUSTOMER)
                            .where(CUSTOMER.CUSTOMER_CODE.eq(requestDto.customerCodeMain()))
            );

            if (!mainCustomerExists) {
                throw new CustomerNotFoundException(
                        "Основной customer с кодом " + requestDto.customerCodeMain() + " не найден"
                );
            }
        }

        Map<Field<?>, Object> fieldsToUpdate = new HashMap<>();

        if (requestDto.customerName() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_NAME, requestDto.customerName());
        }

        if (requestDto.customerInn() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_INN, requestDto.customerInn());
        }

        if (requestDto.customerKpp() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_KPP, requestDto.customerKpp());
        }

        if (requestDto.customerLegalAddress() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_LEGAL_ADDRESS, requestDto.customerLegalAddress());
        }

        if (requestDto.customerPostalAddress() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_POSTAL_ADDRESS, requestDto.customerPostalAddress());
        }

        if (requestDto.customerEmail() != null) {
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_EMAIL, requestDto.customerEmail());
        }

        if (requestDto.customerCodeMain() != null) {
            String codeMainValue = requestDto.customerCodeMain().isBlank() ? null : requestDto.customerCodeMain();
            fieldsToUpdate.put(CUSTOMER.CUSTOMER_CODE_MAIN, codeMainValue);
        }

        if (requestDto.isOrganization() != null) {
            fieldsToUpdate.put(CUSTOMER.IS_ORGANIZATION, requestDto.isOrganization());
        }

        if (requestDto.isPerson() != null) {
            fieldsToUpdate.put(CUSTOMER.IS_PERSON, requestDto.isPerson());
        }

        if (fieldsToUpdate.isEmpty()) {
            return getCustomer(customerCode);
        }

        Iterator<Map.Entry<Field<?>, Object>> iterator = fieldsToUpdate.entrySet().iterator();
        Map.Entry<Field<?>, Object> firstEntry = iterator.next();

        UpdateSetMoreStep<?> updateStep = dsl.update(CUSTOMER)
                .set((Field<Object>) firstEntry.getKey(), firstEntry.getValue());

        while (iterator.hasNext()) {
            Map.Entry<Field<?>, Object> entry = iterator.next();
            updateStep = updateStep.set((Field<Object>) entry.getKey(), entry.getValue());
        }

        int updatedCount = updateStep
                .where(CUSTOMER.CUSTOMER_CODE.eq(customerCode))
                .execute();

        if (updatedCount == 0) {
            throw new CustomerNotFoundException("Не удалось обновить customer с кодом " + customerCode);
        }

        // Возвращаем обновленные данные
        return getCustomer(customerCode);
    }

    @Override
    @Transactional
    public void deleteCustomer(String customerCode) {
        int deleted = dsl.deleteFrom(CUSTOMER)
                .where(CUSTOMER.CUSTOMER_CODE.eq(customerCode))
                .execute();

        if (deleted == 0) {
            throw new CustomerNotFoundException("Customer с кодом " + customerCode + " не найден");
        }
    }
}
