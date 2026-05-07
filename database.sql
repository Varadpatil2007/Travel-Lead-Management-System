CREATE DATABASE makeeasytrip_crm;
USE makeeasytrip_crm;
CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(100),
  source VARCHAR(50),
  destination VARCHAR(100),
  budget VARCHAR(50),
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE leads
ADD COLUMN next_followup DATE NULL,
ADD COLUMN payment_due DATE NULL,
ADD COLUMN trip_start DATE NULL;
