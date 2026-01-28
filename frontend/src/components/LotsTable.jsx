import React from 'react';
import { Button } from '@consta/uikit/Button';
import { IconEdit } from '@consta/icons/IconEdit';
import { IconTrash } from '@consta/icons/IconTrash';

export const LotsTable = ({ data, onEdit, onDelete }) => {
    if (data.length === 0) {
        return <div style={{ padding: '20px', textAlign: 'center' }}>Нет данных</div>;
    }

    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Наименование</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Код заказчика</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Цена</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Валюта</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>НДС</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #e0e0e0' }}>
                        <td style={{ padding: '12px' }}>{row.lotId}</td>
                        <td style={{ padding: '12px' }}>{row.lotName}</td>
                        <td style={{ padding: '12px' }}>{row.customerCode}</td>
                        <td style={{ padding: '12px' }}>{row.price}</td>
                        <td style={{ padding: '12px' }}>{row.currencyCode}</td>
                        <td style={{ padding: '12px' }}>{row.ndsRate}</td>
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
                                    onClick={() => onDelete(row.lotId)}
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