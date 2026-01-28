import React, { useState } from 'react';
import { Modal } from '@consta/uikit/Modal';
import { Button } from '@consta/uikit/Button';
import { lotAPI } from '../services/api';
import { validateLot } from '../utils/validation';
import { CURRENCY_OPTIONS, NDS_RATES } from '../config/constants';

export const LotModal = ({ mode, lot, customers, onClose, onSuccess }) => {
    const [form, setForm] = useState({
        lotName: lot?.lotName || '',
        customerCode: lot?.customerCode || '',
        price: lot?.price || 0,
        currencyCode: lot?.currencyCode || 'RUB',
        ndsRate: lot?.ndsRate || 'Без НДС',
        placeDelivery: lot?.placeDelivery || '',
        dateDelivery: lot?.dateDelivery
            ? new Date(lot.dateDelivery).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0]
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = async () => {
        const validationErrors = validateLot(form);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const submitData = {
                ...form,
                dateDelivery: new Date(form.dateDelivery).toISOString()
            };

            const response = mode === 'add'
                ? await lotAPI.create(submitData)
                : await lotAPI.update(lot.lotId, submitData);

            if (response.ok) {
                alert(mode === 'add' ? 'Лот добавлен' : 'Лот обновлен');
                onSuccess();
            } else {
                alert('Ошибка при сохранении');
            }
        } catch (error) {
            alert('Ошибка при сохранении');
        }
    };

    return (
        <Modal isOpen={true} hasOverlay onClickOutside={onClose} onEsc={onClose}>
            <div style={{ padding: '24px', width: '550px', maxHeight: '85vh', overflowY: 'auto', boxSizing: 'border-box' }}>
                <h2 style={{ marginBottom: '20px', marginTop: 0 }}>
                    {mode === 'add' ? 'Добавить лот' : 'Редактировать лот'}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Наименование лота <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.lotName}
                            onChange={(e) => {
                                setForm({ ...form, lotName: e.target.value });
                                if (errors.lotName) setErrors({ ...errors, lotName: null });
                            }}
                            placeholder="Введите наименование"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.lotName ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.lotName && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.lotName}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Код заказчика <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                            value={form.customerCode}
                            onChange={(e) => {
                                setForm({ ...form, customerCode: e.target.value });
                                if (errors.customerCode) setErrors({ ...errors, customerCode: null });
                            }}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerCode ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box',
                                cursor: 'pointer'
                            }}
                        >
                            <option value="">-- Выберите заказчика --</option>
                            {customers.map((c) => (
                                <option key={c.customerCode} value={c.customerCode}>
                                    {c.customerCode} - {c.customerName}
                                </option>
                            ))}
                        </select>
                        {errors.customerCode && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerCode}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Цена <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={form.price}
                            onChange={(e) => {
                                setForm({ ...form, price: parseFloat(e.target.value) || 0 });
                                if (errors.price) setErrors({ ...errors, price: null });
                            }}
                            placeholder="0.00"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.price ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.price && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.price}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Валюта <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                            value={form.currencyCode}
                            onChange={(e) => setForm({ ...form, currencyCode: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box',
                                cursor: 'pointer'
                            }}
                        >
                            {CURRENCY_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Ставка НДС <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                            value={form.ndsRate}
                            onChange={(e) => setForm({ ...form, ndsRate: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box',
                                cursor: 'pointer'
                            }}
                        >
                            {NDS_RATES.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Грузополучатель <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.placeDelivery}
                            onChange={(e) => {
                                setForm({ ...form, placeDelivery: e.target.value });
                                if (errors.placeDelivery) setErrors({ ...errors, placeDelivery: null });
                            }}
                            placeholder="Место доставки"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.placeDelivery ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.placeDelivery && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.placeDelivery}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Дата доставки <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="date"
                            value={form.dateDelivery}
                            onChange={(e) => {
                                setForm({ ...form, dateDelivery: e.target.value });
                                if (errors.dateDelivery) setErrors({ ...errors, dateDelivery: null });
                            }}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.dateDelivery ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box',
                                cursor: 'pointer'
                            }}
                        />
                        {errors.dateDelivery && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.dateDelivery}
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
                    <Button label="Отмена" view="ghost" onClick={onClose} />
                    <Button label="Сохранить" onClick={handleSubmit} />
                </div>
            </div>
        </Modal>
    );
};