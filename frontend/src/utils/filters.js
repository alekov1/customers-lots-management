export const filterCustomers = (customers, { searchTerm, searchInn, searchAddress }) => {
    return customers.filter(c => {
        const matchesGeneral = JSON.stringify(c).toLowerCase().includes(searchTerm.toLowerCase());
        const matchesInn = !searchInn || (c.customerInn && c.customerInn.includes(searchInn));
        const matchesAddress = !searchAddress || (c.customerLegalAddress && c.customerLegalAddress.toLowerCase().includes(searchAddress.toLowerCase()));
        return matchesGeneral && matchesInn && matchesAddress;
    });
};

export const filterLots = (lots, { searchTerm, dateFrom, dateTo }) => {
    return lots.filter(l => {
        const matchesGeneral = JSON.stringify(l).toLowerCase().includes(searchTerm.toLowerCase());

        if (!dateFrom && !dateTo) {
            return matchesGeneral;
        }

        const lotDate = new Date(l.dateDelivery);
        let matchesDate = true;

        if (dateFrom) {
            matchesDate = matchesDate && lotDate >= new Date(dateFrom);
        }

        if (dateTo) {
            matchesDate = matchesDate && lotDate <= new Date(dateTo);
        }

        return matchesGeneral && matchesDate;
    });
};