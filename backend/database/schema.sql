-- Machado Burger - PostgreSQL schema
-- Executar via: psql -f backend/database/schema.sql

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Admin (acesso ao painel)
CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Produtos (snapshot para relatórios)
-- Se quiser que sempre use o preço/nome do cardápio da época do pedido,
-- usamos snapshot nos itens, então esta tabela é opcional.
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE,
  name TEXT NOT NULL,
  price NUMERIC(12,2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Pedidos
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number BIGINT GENERATED ALWAYS AS IDENTITY UNIQUE,

  -- Dados do cliente (ETAPA 1)
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,

  -- Endereço (ETAPA 2)
  address_street TEXT NOT NULL,
  address_number TEXT NOT NULL,
  address_neighborhood TEXT NOT NULL,
  address_complement TEXT,
  address_city TEXT NOT NULL,

  -- Pagamento (ETAPA 3)
  payment_method TEXT NOT NULL CHECK (payment_method IN ('PIX','DEBIT','CREDIT','CASH')),
  change_amount NUMERIC(12,2), -- quando pagamento = DINHEIRO

  -- Itens e valores (snapshot)
  items_total NUMERIC(12,2) NOT NULL DEFAULT 0,
  total_amount NUMERIC(12,2) NOT NULL DEFAULT 0,

  -- Controle WhatsApp (sem webhooks)
  whatsapp_code TEXT UNIQUE NOT NULL,
  whatsapp_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (whatsapp_status IN ('PENDING','CONFIRMED')),

  -- Status do pedido (painel)
  status TEXT NOT NULL DEFAULT 'RECEBIDO' CHECK (status IN ('RECEBIDO','EM_PREPARO','NA_ROTA','FINALIZADO')),

  -- Auditoria
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Cancelamento futuro
  cancelled_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,

  product_name TEXT NOT NULL,
  unit_price NUMERIC(12,2) NOT NULL,
  qty INTEGER NOT NULL CHECK (qty > 0),
  line_total NUMERIC(12,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('RECEBIDO','EM_PREPARO','NA_ROTA','FINALIZADO')),
  changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  changed_by TEXT
);

-- Tabela para armazenar os relatórios de fechamento de expediente
CREATE TABLE IF NOT EXISTS daily_reports (
    id SERIAL PRIMARY KEY,
    report_date DATE DEFAULT CURRENT_DATE,
    total_orders INTEGER NOT NULL,
    total_revenue DECIMAL(10,2) NOT NULL,
    average_ticket DECIMAL(10,2) NOT NULL,
    finished_orders INTEGER NOT NULL,
    canceled_orders INTEGER NOT NULL,
    top_products JSONB, -- Armazena a lista de produtos mais vendidos
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_whatsapp_code ON orders(whatsapp_code);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- Trigger para updated_at
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_orders_updated_at ON orders;
CREATE TRIGGER trg_orders_updated_at
BEFORE UPDATE ON orders
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
