import { VALIDATION_RULES } from '../config/constants';

export const validateCustomer = (form) => {
    const errors = {};

    if (!form.customerName.trim()) {
        errors.customerName = 'Наименование обязательно для заполнения';
    }

    if (!form.customerInn.trim()) {
        errors.customerInn = 'ИНН обязателен для заполнения';
    } else if (form.customerInn.length < VALIDATION_RULES.INN_MIN_LENGTH) {
        errors.customerInn = `ИНН должен содержать минимум ${VALIDATION_RULES.INN_MIN_LENGTH} символов`;
    }

    if (!form.customerKpp.trim()) {
        errors.customerKpp = 'КПП обязателен для заполнения';
    } else if (form.customerKpp.length !== VALIDATION_RULES.KPP_LENGTH) {
        errors.customerKpp = `КПП должен содержать ровно ${VALIDATION_RULES.KPP_LENGTH} символов`;
    }

    if (!form.customerLegalAddress.trim()) {
        errors.customerLegalAddress = 'Юридический адрес обязателен для заполнения';
    }

    if (!form.customerPostalAddress.trim()) {
        errors.customerPostalAddress = 'Почтовый адрес обязателен для заполнения';
    }

    if (!form.customerEmail.trim()) {
        errors.customerEmail = 'Email обязателен для заполнения';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail)) {
        errors.customerEmail = 'Некорректный формат email';
    }

    if (!form.isOrganization && !form.isPerson) {
        errors.type = 'Выберите тип контрагента';
    }

    return errors;
};

export const validateLot = (form) => {
    const errors = {};

    if (!form.lotName.trim()) {
        errors.lotName = 'Наименование лота обязательно для заполнения';
    }

    if (!form.customerCode.trim()) {
        errors.customerCode = 'Код заказчика обязателен для заполнения';
    }

    if (form.price <= 0) {
        errors.price = 'Цена должна быть больше 0';
    }

    if (!form.placeDelivery.trim()) {
        errors.placeDelivery = 'Грузополучатель обязателен для заполнения';
    }

    if (!form.dateDelivery) {
        errors.dateDelivery = 'Дата доставки обязательна для заполнения';
    }

    return errors;
};