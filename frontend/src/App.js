import React, { useState, useEffect } from 'react';
import { Theme, presetGpnDefault } from '@consta/uikit/Theme';
import { Button } from '@consta/uikit/Button';
import { IconAdd } from '@consta/icons/IconAdd';
import { customerAPI, lotAPI } from './services/api';
import { CustomerModal } from './components/CustomerModal';
import { LotModal } from './components/LotModal';
import { CustomersTable } from './components/CustomersTable';
import { LotsTable } from './components/LotsTable';
import { filterCustomers, filterLots } from './utils/filters';
import { APP_CONFIG } from './config/constants';

const App = () => {
    const [activeTab, setActiveTab] = useState('customers');
    const [customers, setCustomers] = useState([]);
    const [lots, setLots] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentItem, setCurrentItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchInn, setSearchInn] = useState('');
    const [searchAddress, setSearchAddress] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        if (activeTab === 'customers') {
            fetchCustomers();
        } else {
            fetchLots();
        }
    }, [activeTab]);

    const fetchCustomers = async () => {
        setLoading(true);
        try {
            const data = await customerAPI.getAll();
            setCustomers(data);
        } catch (error) {
            console.error('Ошибка загрузки заказчиков:', error);
            alert('Не удалось загрузить заказчиков. Проверьте, что бэкенд запущен.');
        }
        setLoading(false);
    };

    const fetchLots = async () => {
        setLoading(true);
        try {
            const data = await lotAPI.getAll();
            setLots(data);
        } catch (error) {
            console.error('Ошибка загрузки лотов:', error);
            alert('Не удалось загрузить лоты. Проверьте, что бэкенд запущен.');
        }
        setLoading(false);
    };

    const deleteCustomer = async (customerCode) => {
        if (!window.confirm('Удалить заказчика?')) return;
        try {
            await customerAPI.delete(customerCode);
            fetchCustomers();
        } catch (error) {
            alert('Ошибка удаления');
        }
    };

    const deleteLot = async (lotId) => {
        if (!window.confirm('Удалить лот?')) return;
        try {
            await lotAPI.delete(lotId);
            fetchLots();
        } catch (error) {
            alert('Ошибка удаления');
        }
    };

    const filteredCustomers = filterCustomers(customers, { searchTerm, searchInn, searchAddress });
    const filteredLots = filterLots(lots, { searchTerm, dateFrom, dateTo });

    return (
        <Theme preset={presetGpnDefault}>
            <div style={{ padding: '24px', minHeight: '100vh', background: '#f5f5f5' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h1 style={{ margin: 0 }}>{APP_CONFIG.name}</h1>
                        <span style={{ fontSize: '12px', color: '#666' }}>v{APP_CONFIG.version}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                        <button
                            onClick={() => setActiveTab('customers')}
                            style={{
                                padding: '10px 20px',
                                background: activeTab === 'customers' ? '#0071b2' : 'white',
                                color: activeTab === 'customers' ? 'white' : '#002033',
                                border: '1px solid #0071b2',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            Заказчики
                        </button>
                        <button
                            onClick={() => setActiveTab('lots')}
                            style={{
                                padding: '10px 20px',
                                background: activeTab === 'lots' ? '#0071b2' : 'white',
                                color: activeTab === 'lots' ? 'white' : '#002033',
                                border: '1px solid #0071b2',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            Лоты
                        </button>
                    </div>

                    <div style={{ background: 'white', padding: '24px', borderRadius: '8px' }}>
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                                <input
                                    type="text"
                                    placeholder="Общий поиск..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{
                                        flex: 1,
                                        padding: '8px 12px',
                                        border: '1px solid #ccc',
                                        borderRadius: '4px',
                                        fontSize: '14px',
                                        minWidth: '200px'
                                    }}
                                />
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    style={{
                                        padding: '8px 16px',
                                        background: showFilters ? '#0071b2' : 'white',
                                        color: showFilters ? 'white' : '#0071b2',
                                        border: '1px solid #0071b2',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '14px'
                                    }}
                                >
                                    {showFilters ? '✓ Фильтры' : 'Фильтры'}
                                </button>
                                <Button
                                    label="Добавить"
                                    iconLeft={IconAdd}
                                    onClick={() => {
                                        setModalMode('add');
                                        setCurrentItem(null);
                                        setIsModalOpen(true);
                                    }}
                                />
                            </div>

                            {showFilters && activeTab === 'customers' && (
                                <div style={{
                                    padding: '16px',
                                    background: '#f8f9fa',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    gap: '12px',
                                    flexWrap: 'wrap'
                                }}>
                                    <div style={{ flex: 1, minWidth: '200px' }}>
                                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500' }}>
                                            Поиск по ИНН
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Введите ИНН"
                                            value={searchInn}
                                            onChange={(e) => setSearchInn(e.target.value)}
                                            style={{
                                                width: '100%',
                                                padding: '8px 12px',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                boxSizing: 'border-box'
                                            }}
                                        />
                                    </div>
                                    <div style={{ flex: 1, minWidth: '200px' }}>
                                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500' }}>
                                            Поиск по юр. адресу
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Введите адрес"
                                            value={searchAddress}
                                            onChange={(e) => setSearchAddress(e.target.value)}
                                            style={{
                                                width: '100%',
                                                padding: '8px 12px',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                boxSizing: 'border-box'
                                            }}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                        <button
                                            onClick={() => {
                                                setSearchInn('');
                                                setSearchAddress('');
                                            }}
                                            style={{
                                                padding: '8px 16px',
                                                background: 'white',
                                                color: '#666',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '14px'
                                            }}
                                        >
                                            Сбросить
                                        </button>
                                    </div>
                                </div>
                            )}

                            {showFilters && activeTab === 'lots' && (
                                <div style={{
                                    padding: '16px',
                                    background: '#f8f9fa',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    gap: '12px',
                                    flexWrap: 'wrap'
                                }}>
                                    <div style={{ flex: 1, minWidth: '180px' }}>
                                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500' }}>
                                            Дата доставки от
                                        </label>
                                        <input
                                            type="date"
                                            value={dateFrom}
                                            onChange={(e) => setDateFrom(e.target.value)}
                                            style={{
                                                width: '100%',
                                                padding: '8px 12px',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                boxSizing: 'border-box',
                                                cursor: 'pointer'
                                            }}
                                        />
                                    </div>
                                    <div style={{ flex: 1, minWidth: '180px' }}>
                                        <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '500' }}>
                                            Дата доставки до
                                        </label>
                                        <input
                                            type="date"
                                            value={dateTo}
                                            onChange={(e) => setDateTo(e.target.value)}
                                            style={{
                                                width: '100%',
                                                padding: '8px 12px',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                boxSizing: 'border-box',
                                                cursor: 'pointer'
                                            }}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                        <button
                                            onClick={() => {
                                                setDateFrom('');
                                                setDateTo('');
                                            }}
                                            style={{
                                                padding: '8px 16px',
                                                background: 'white',
                                                color: '#666',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '14px'
                                            }}
                                        >
                                            Сбросить
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {loading ? (
                            <div style={{ padding: '40px', textAlign: 'center' }}>Загрузка...</div>
                        ) : (
                            <>
                                {activeTab === 'customers' ? (
                                    <CustomersTable
                                        data={filteredCustomers}
                                        onEdit={(item) => {
                                            setModalMode('edit');
                                            setCurrentItem(item);
                                            setIsModalOpen(true);
                                        }}
                                        onDelete={deleteCustomer}
                                    />
                                ) : (
                                    <LotsTable
                                        data={filteredLots}
                                        onEdit={(item) => {
                                            setModalMode('edit');
                                            setCurrentItem(item);
                                            setIsModalOpen(true);
                                        }}
                                        onDelete={deleteLot}
                                    />
                                )}
                            </>
                        )}
                    </div>
                </div>

                {isModalOpen && activeTab === 'customers' && (
                    <CustomerModal
                        mode={modalMode}
                        customer={currentItem}
                        customers={customers}
                        onClose={() => setIsModalOpen(false)}
                        onSuccess={() => {
                            setIsModalOpen(false);
                            fetchCustomers();
                        }}
                    />
                )}

                {isModalOpen && activeTab === 'lots' && (
                    <LotModal
                        mode={modalMode}
                        lot={currentItem}
                        customers={customers}
                        onClose={() => setIsModalOpen(false)}
                        onSuccess={() => {
                            setIsModalOpen(false);
                            fetchLots();
                        }}
                    />
                )}
            </div>
        </Theme>
    );
};

export default App;
