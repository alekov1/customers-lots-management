import React from 'react';
import { Button } from '@consta/uikit/Button';
import { IconEdit } from '@consta/icons/IconEdit';
import { IconTrash } from '@consta/icons/IconTrash';

export const CustomersTable = ({ data, onEdit, onDelete }) => {
    if (data.length === 0) {
        return <div style={{ padding: '20px', textAlign: 'center' }}>Нет данных</div>;
    }

    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Код</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Наименование</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ИНН</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>КПП</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #e0e0e0' }}>
                        <td style={{ padding: '12px' }}>{row.customerCode}</td>
                        <td style={{ padding: '12px' }}>{row.customerName}</td>
                        <td style={{ padding: '12px' }}>{row.customerInn}</td>
                        <td style={{ padding: '12px' }}>{row.customerKpp}</td>
                        <td style={{ padding: '12px' }}>{row.customerEmail}</td>
                        <td style={{ padding: '12px' }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <Button
                                    size="s"
                                    view="ghost"
                                    iconLeft={IconEdit}
                                    onClick={() => onEdit(row)}
                                />
                                <Button
                                    size="s"
                                    view="ghost"
                                    iconLeft={IconTrash}
                                    onClick={() => onDelete(row.customerCode)}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};