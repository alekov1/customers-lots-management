export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

export const APP_CONFIG = {
    name: process.env.REACT_APP_NAME || 'Customer & Lot Manager',
    version: process.env.REACT_APP_VERSION || '1.0.0'
};

export const CURRENCY_OPTIONS = [
    { value: 'RUB', label: 'RUB - Российский рубль' },
    { value: 'USD', label: 'USD - Доллар США' },
    { value: 'EUR', label: 'EUR - Евро' }
];

export const NDS_RATES = [
    { value: 'Без НДС', label: 'Без НДС' },
    { value: '18%', label: '18%' },
    { value: '20%', label: '20%' }
];

export const VALIDATION_RULES = {
    INN_MIN_LENGTH: 10,
    INN_MAX_LENGTH: 12,
    KPP_LENGTH: 9
};