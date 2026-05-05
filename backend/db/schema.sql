-- Run this file in PostgreSQL to create the database schema

CREATE DATABASE hospital_finder;

\c hospital_finder;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  dob DATE,
  gender VARCHAR(10),
  blood_group VARCHAR(5),
  address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE hospitals (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  location VARCHAR(200) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  type VARCHAR(100),
  beds INTEGER,
  established DATE,
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE hospital_diseases (
  id SERIAL PRIMARY KEY,
  hospital_id INTEGER REFERENCES hospitals(id) ON DELETE CASCADE,
  disease VARCHAR(100) NOT NULL
);

CREATE TABLE doctors (
  id SERIAL PRIMARY KEY,
  hospital_id INTEGER REFERENCES hospitals(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  specialization VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'Available',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE time_slots (
  id SERIAL PRIMARY KEY,
  doctor_id INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  time VARCHAR(20) NOT NULL,
  available BOOLEAN DEFAULT TRUE
);

CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  hospital_id INTEGER REFERENCES hospitals(id),
  doctor_id INTEGER REFERENCES doctors(id),
  time_slot_id INTEGER REFERENCES time_slots(id),
  disease VARCHAR(100),
  status VARCHAR(20) DEFAULT 'Upcoming',
  booked_at TIMESTAMP DEFAULT NOW()
);

-- Seed hospitals
INSERT INTO hospitals (name, location, email, phone, type, beds) VALUES
('City General Hospital',      'Cross Cut Road, Coimbatore',   'city@medifind.com',    '0422-1000001', 'Multi-Specialty', 200),
('Green Health Medical Center','Sai Baba Colony, Coimbatore',  'green@medifind.com',   '0422-1000002', 'General',         150),
('Sunrise Healthcare',         'GD Bridge, Coimbatore',        'sunrise@medifind.com', '0422-1000003', 'General',         100),
('Metro Health Clinic',        'Race Course, Coimbatore',      'metro@medifind.com',   '0422-1000004', 'Clinic',           80),
('Vision Care Center',         'Cross Cut Road, Coimbatore',   'vision@medifind.com',  '0422-1000005', 'Eye Specialty',    60),
('Fever Treatment Hospital',   'Gandhipuram, Coimbatore',      'fever@medifind.com',   '0422-1000006', 'General',         120);

-- Seed hospital diseases
INSERT INTO hospital_diseases (hospital_id, disease) VALUES
(1,'Fever'),(1,'Headache'),
(2,'Eye Pain'),(2,'Headache'),
(3,'Fever'),(3,'Ear Pain'),
(4,'Headache'),(4,'Ear Pain'),
(5,'Eye Pain'),
(6,'Fever');

-- Seed doctors
INSERT INTO doctors (hospital_id, name, specialization) VALUES
(1,'Dr. John Smith',    'General Physician'),
(1,'Dr. Sarah Johnson', 'ENT Specialist'),
(2,'Dr. Michael Brown', 'General Physician'),
(2,'Dr. Emily Davis',   'Ophthalmologist'),
(3,'Dr. Robert Wilson', 'General Physician'),
(4,'Dr. Lisa Anderson', 'Neurologist'),
(5,'Dr. Mark Taylor',   'Ophthalmologist'),
(6,'Dr. Jennifer White','General Physician');

-- Seed time slots
INSERT INTO time_slots (doctor_id, time) VALUES
(1,'09:00 AM'),(1,'10:00 AM'),(1,'11:00 AM'),
(2,'02:00 PM'),(2,'03:00 PM'),
(3,'09:30 AM'),(3,'11:30 AM'),
(4,'10:00 AM'),(4,'01:00 PM'),
(5,'08:00 AM'),(5,'04:00 PM'),
(6,'12:00 PM'),
(7,'09:00 AM'),(7,'02:00 PM'),
(8,'10:00 AM'),(8,'03:00 PM');
