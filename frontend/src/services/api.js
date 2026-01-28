import { API_BASE_URL } from '../config/constants';

export const customerAPI = {
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/customers`);
        if (!response.ok) throw new Error('Ошибка загрузки заказчиков');
        return response.json();
    },

    getByCode: async (code) => {
        const response = await fetch(`${API_BASE_URL}/customers/${code}`);
        if (!response.ok) throw new Error('Заказчик не найден');
        return response.json();
    },

    create: async (data) => {
        const response = await fetch(`${API_BASE_URL}/customers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response;
    },

    update: async (code, data) => {
        const response = await fetch(`${API_BASE_URL}/customers/${code}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response;
    },

    delete: async (code) => {
        const response = await fetch(`${API_BASE_URL}/customers/${code}`, {
            method: 'DELETE'
        });
        return response;
    }
};


export const lotAPI = {
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/lots`);
        if (!response.ok) throw new Error('Ошибка загрузки лотов');
        return response.json();
    },

    getById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/lots/${id}`);
        if (!response.ok) throw new Error('Лот не найден');
        return response.json();
    },

    getByCustomer: async (customerCode) => {
        const response = await fetch(`${API_BASE_URL}/lots/customer/${customerCode}`);
        if (!response.ok) throw new Error('Лоты не найдены');
        return response.json();
    },

    create: async (data) => {
        const response = await fetch(`${API_BASE_URL}/lots`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response;
    },

    update: async (id, data) => {
        const response = await fetch(`${API_BASE_URL}/lots/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response;
    },

    delete: async (id) => {
        const response = await fetch(`${API_BASE_URL}/lots/${id}`, {
            method: 'DELETE'
        });
        return response;
    }
};