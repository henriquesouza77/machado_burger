-- =========================================================
-- MACHADO BURGER DATABASE
-- PostgreSQL / Supabase
-- =========================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =========================================================
-- ADMINS
-- =========================================================

CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- PEDIDOS
-- =========================================================

CREATE TABLE IF NOT EXISTS pedidos (
    id BIGSERIAL PRIMARY KEY,

    cliente_nome TEXT NOT NULL,
    cliente_telefone TEXT NOT NULL,
    endereco TEXT NOT NULL,

    total NUMERIC(10,2) NOT NULL,

    status TEXT NOT NULL DEFAULT 'recebido'
        CHECK (
            status IN (
                'recebido',
                'em_preparo',
                'na_rota',
                'finalizado'
            )
        ),

    criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- ITENS DOS PEDIDOS
-- =========================================================

CREATE TABLE IF NOT EXISTS pedido_itens (

    id BIGSERIAL PRIMARY KEY,

    pedido_id BIGINT NOT NULL
        REFERENCES pedidos(id)
        ON DELETE CASCADE,

    nome_produto TEXT NOT NULL,

    preco NUMERIC(10,2) NOT NULL,

    quantidade INTEGER NOT NULL
);

-- =========================================================
-- RELATÓRIOS
-- =========================================================

CREATE TABLE IF NOT EXISTS daily_reports (

    id BIGSERIAL PRIMARY KEY,

    report_date DATE DEFAULT CURRENT_DATE,

    total_orders INTEGER NOT NULL,

    total_revenue NUMERIC(10,2) NOT NULL,

    average_ticket NUMERIC(10,2) NOT NULL,

    finished_orders INTEGER NOT NULL,

    canceled_orders INTEGER NOT NULL DEFAULT 0,

    top_products JSONB,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- ÍNDICES
-- =========================================================

CREATE INDEX IF NOT EXISTS idx_pedidos_status
ON pedidos(status);

CREATE INDEX IF NOT EXISTS idx_pedidos_data
ON pedidos(criado_em);

CREATE INDEX IF NOT EXISTS idx_itens_pedido
ON pedido_itens(pedido_id);