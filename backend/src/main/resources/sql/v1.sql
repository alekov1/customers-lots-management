CREATE TABLE purchase.customer (
                                   customer_code VARCHAR(50) PRIMARY KEY,
                                   customer_name VARCHAR(255) NOT NULL,
                                   customer_inn VARCHAR(12),
                                   customer_kpp VARCHAR(9),
                                   customer_legal_address VARCHAR(500),
                                   customer_postal_address VARCHAR(500),
                                   customer_email VARCHAR(100),
                                   customer_code_main VARCHAR(50),
                                   is_organization BOOLEAN DEFAULT FALSE,
                                   is_person BOOLEAN DEFAULT FALSE,
                                   CONSTRAINT fk_customer_main FOREIGN KEY (customer_code_main)
                                       REFERENCES purchase.customer(customer_code) ON DELETE SET NULL,
                                   CONSTRAINT chk_customer_type CHECK (
                                       (is_organization AND NOT is_person) OR
                                       (is_person AND NOT is_organization)
                                       )
);

CREATE INDEX idx_customer_inn ON purchase.customer(customer_inn);
CREATE INDEX idx_customer_name ON purchase.customer(customer_name);
CREATE INDEX idx_customer_main ON purchase.customer(customer_code_main);

CREATE TABLE purchase.lot (
                              lot_id SERIAL PRIMARY KEY,
                              lot_name VARCHAR(255) NOT NULL,
                              customer_code VARCHAR(50) NOT NULL,
                              price NUMERIC(15, 2) NOT NULL CHECK (price >= 0),
                              currency_code VARCHAR(3) NOT NULL CHECK (currency_code IN ('RUB', 'USD', 'EUR')),
                              nds_rate VARCHAR(20) NOT NULL CHECK (nds_rate IN ('Без НДС', '18%', '20%')),
                              place_delivery VARCHAR(500),
                              date_delivery TIMESTAMP,
                              CONSTRAINT fk_lot_customer FOREIGN KEY (customer_code)
                                  REFERENCES purchase.customer(customer_code) ON DELETE CASCADE
);


CREATE INDEX idx_lot_customer ON purchase.lot(customer_code);
CREATE INDEX idx_lot_date_delivery ON purchase.lot(date_delivery);