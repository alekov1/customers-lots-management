import React, { useState } from 'react';
import { Modal } from '@consta/uikit/Modal';
import { Button } from '@consta/uikit/Button';
import { customerAPI } from '../services/api';
import { validateCustomer } from '../utils/validation';
import { VALIDATION_RULES } from '../config/constants';

export const CustomerModal = ({ mode, customer, customers, onClose, onSuccess }) => {
    const [form, setForm] = useState({
        customerName: customer?.customerName || '',
        customerInn: customer?.customerInn || '',
        customerKpp: customer?.customerKpp || '',
        customerLegalAddress: customer?.customerLegalAddress || '',
        customerPostalAddress: customer?.customerPostalAddress || '',
        customerEmail: customer?.customerEmail || '',
        customerCodeMain: customer?.customerCodeMain || '',
        isOrganization: customer?.isOrganization || false,
        isPerson: customer?.isPerson || false
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = async () => {
        const validationErrors = validateCustomer(form);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const submitData = {
                ...form,
                customerCodeMain: form.customerCodeMain.trim() === '' ? null : form.customerCodeMain
            };

            const response = mode === 'add'
                ? await customerAPI.create(submitData)
                : await customerAPI.update(customer.customerCode, submitData);

            if (response.ok) {
                alert(mode === 'add' ? 'Заказчик добавлен' : 'Заказчик обновлен');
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
                    {mode === 'add' ? 'Добавить заказчика' : 'Редактировать заказчика'}
                </h2>

                {mode === 'edit' && (
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Код контрагента (генерируется автоматически)
                        </label>
                        <div style={{ padding: '10px 12px', background: '#f0f0f0', borderRadius: '4px', color: '#666' }}>
                            {customer.customerCode}
                        </div>
                    </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Наименование <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.customerName}
                            onChange={(e) => {
                                setForm({ ...form, customerName: e.target.value });
                                if (errors.customerName) setErrors({ ...errors, customerName: null });
                            }}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerName ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerName && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerName}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            ИНН ({VALIDATION_RULES.INN_MIN_LENGTH}-{VALIDATION_RULES.INN_MAX_LENGTH} символов) <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.customerInn}
                            maxLength={VALIDATION_RULES.INN_MAX_LENGTH}
                            onChange={(e) => {
                                setForm({ ...form, customerInn: e.target.value });
                                if (errors.customerInn) setErrors({ ...errors, customerInn: null });
                            }}
                            placeholder="Введите ИНН"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerInn ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerInn && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerInn}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            КПП ({VALIDATION_RULES.KPP_LENGTH} символов) <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.customerKpp}
                            maxLength={VALIDATION_RULES.KPP_LENGTH}
                            onChange={(e) => {
                                setForm({ ...form, customerKpp: e.target.value });
                                if (errors.customerKpp) setErrors({ ...errors, customerKpp: null });
                            }}
                            placeholder="Введите КПП"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerKpp ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerKpp && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerKpp}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Юридический адрес <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.customerLegalAddress}
                            onChange={(e) => {
                                setForm({ ...form, customerLegalAddress: e.target.value });
                                if (errors.customerLegalAddress) setErrors({ ...errors, customerLegalAddress: null });
                            }}
                            placeholder="Введите юридический адрес"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerLegalAddress ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerLegalAddress && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerLegalAddress}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Почтовый адрес <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={form.customerPostalAddress}
                            onChange={(e) => {
                                setForm({ ...form, customerPostalAddress: e.target.value });
                                if (errors.customerPostalAddress) setErrors({ ...errors, customerPostalAddress: null });
                            }}
                            placeholder="Введите почтовый адрес"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerPostalAddress ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerPostalAddress && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerPostalAddress}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Email <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="email"
                            value={form.customerEmail}
                            onChange={(e) => {
                                setForm({ ...form, customerEmail: e.target.value });
                                if (errors.customerEmail) setErrors({ ...errors, customerEmail: null });
                            }}
                            placeholder="example@mail.ru"
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                border: errors.customerEmail ? '2px solid #e74c3c' : '1px solid #ccc',
                                borderRadius: '4px',
                                fontSize: '14px',
                                boxSizing: 'border-box'
                            }}
                        />
                        {errors.customerEmail && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.customerEmail}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            Вышестоящий контрагент
                        </label>
                        <select
                            value={form.customerCodeMain}
                            onChange={(e) => setForm({ ...form, customerCodeMain: e.target.value })}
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
                            <option value="">-- Не выбрано --</option>
                            {customers.map((c) => (
                                <option key={c.customerCode} value={c.customerCode}>
                                    {c.customerCode} - {c.customerName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '12px', fontSize: '14px', fontWeight: '500' }}>
                            Тип контрагента <span style={{ color: 'red' }}>*</span>
                        </label>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            padding: '10px',
                            border: errors.type ? '2px solid #e74c3c' : '1px solid #e0e0e0',
                            borderRadius: '4px'
                        }}>
                            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    checked={form.isOrganization}
                                    onChange={() => {
                                        setForm({ ...form, isOrganization: true, isPerson: false });
                                        if (errors.type) setErrors({ ...errors, type: null });
                                    }}
                                    style={{ marginRight: '8px', cursor: 'pointer' }}
                                />
                                <span style={{ fontSize: '14px' }}>Юридическое лицо</span>
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    checked={form.isPerson}
                                    onChange={() => {
                                        setForm({ ...form, isOrganization: false, isPerson: true });
                                        if (errors.type) setErrors({ ...errors, type: null });
                                    }}
                                    style={{ marginRight: '8px', cursor: 'pointer' }}
                                />
                                <span style={{ fontSize: '14px' }}>Физическое лицо</span>
                            </label>
                        </div>
                        {errors.type && (
                            <div style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>
                                {errors.type}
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