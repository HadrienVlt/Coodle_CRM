
-- Create users table
CREATE TABLE public.users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  avatar TEXT,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT,
  gender TEXT CHECK (gender IN ('Homme', 'Femme')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create contacts table
CREATE TABLE public.contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  avatar TEXT,
  email TEXT UNIQUE NOT NULL,
  company TEXT,
  status TEXT CHECK (status IN ('active', 'archived', 'new')) DEFAULT 'new',
  gender TEXT CHECK (gender IN ('Homme', 'Femme')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create invoices table
CREATE TABLE public.invoices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_number TEXT UNIQUE NOT NULL,
  customer TEXT NOT NULL,
  date DATE NOT NULL,
  due_date DATE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('Payée', 'En attente', 'En retard', 'Brouillon')) DEFAULT 'Brouillon',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create expense_reports table
CREATE TABLE public.expense_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  employee_name TEXT NOT NULL,
  date DATE NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('Approuvée', 'En attente', 'Rejetée', 'Brouillon')) DEFAULT 'Brouillon',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_reports ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations for authenticated users (basic setup)
-- Users policies
CREATE POLICY "Allow all operations on users" ON public.users
  FOR ALL USING (true) WITH CHECK (true);

-- Contacts policies
CREATE POLICY "Allow all operations on contacts" ON public.contacts
  FOR ALL USING (true) WITH CHECK (true);

-- Invoices policies
CREATE POLICY "Allow all operations on invoices" ON public.invoices
  FOR ALL USING (true) WITH CHECK (true);

-- Expense reports policies
CREATE POLICY "Allow all operations on expense_reports" ON public.expense_reports
  FOR ALL USING (true) WITH CHECK (true);

-- Insert sample data
INSERT INTO public.users (first_name, last_name, avatar, email, phone, role, gender) VALUES
('Jean', 'Dupont', 'https://i.pravatar.cc/40?u=a', 'jean.dupont@example.com', '01 23 45 67 89', 'Admin', 'Homme'),
('Marie', 'Curie', 'https://i.pravatar.cc/40?u=b', 'marie.curie@example.com', '09 87 65 43 21', 'Développeur', 'Femme'),
('Pierre', 'Martin', 'https://i.pravatar.cc/40?u=c', 'pierre.martin@example.com', '06 12 34 56 78', 'Designer', 'Homme'),
('Sophie', 'Lefebvre', 'https://i.pravatar.cc/40?u=d', 'sophie.lefebvre@example.com', '07 12 34 56 78', 'Chef de projet', 'Femme');

INSERT INTO public.contacts (first_name, last_name, phone, avatar, email, company, status, gender) VALUES
('Alice', 'Johnson', '202-555-0181', 'https://i.pravatar.cc/40?u=a', 'alice.j@example.com', 'Innovate Inc.', 'active', 'Femme'),
('Bob', 'Williams', '202-555-0192', 'https://i.pravatar.cc/40?u=b', 'bob.w@example.com', 'Tech Solutions', 'new', 'Homme'),
('Charlie', 'Brown', '202-555-0147', 'https://i.pravatar.cc/40?u=c', 'charlie.b@example.com', 'Creative Minds', 'active', 'Homme'),
('Diana', 'Miller', '202-555-0168', 'https://i.pravatar.cc/40?u=d', 'diana.m@example.com', 'Data Systems', 'archived', 'Femme'),
('Ethan', 'Davis', '202-555-0121', 'https://i.pravatar.cc/40?u=e', 'ethan.d@example.com', 'Future Forward', 'active', 'Homme');

INSERT INTO public.invoices (invoice_number, customer, date, due_date, amount, status) VALUES
('FACT-001', 'Acme Inc.', '2025-06-01', '2025-07-01', 1200.00, 'Payée'),
('FACT-002', 'Stark Industries', '2025-06-05', '2025-07-05', 2500.50, 'En attente'),
('FACT-003', 'Wayne Enterprises', '2025-05-10', '2025-06-10', 800.00, 'En retard');

INSERT INTO public.expense_reports (employee_name, date, description, amount, status) VALUES
('Alice Martin', '2025-06-10', 'Déjeuner client', 45.50, 'Approuvée'),
('Bob Dupont', '2025-06-12', 'Fournitures de bureau', 120.00, 'En attente'),
('Alice Martin', '2025-06-14', 'Billet de train', 89.90, 'Rejetée');
