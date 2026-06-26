-- Machado Burger - seed inicial
-- Usuário: adm
-- Senha:   machado123
-- IMPORTANTE: troque essa senha em produção (gere um novo hash com bcrypt).

INSERT INTO admins (username, password_hash)
SELECT 'adm', '$2b$10$iCw.ZOmeSSHHclyFLXEozeF1sjDdVktm2uEzye5amSSsKL12E0AGe'
WHERE NOT EXISTS (SELECT 1 FROM admins WHERE username = 'adm');


-- Produtos (opcional). O snapshot é persistido em order_items, mas seeds podem ajudar relatórios.
-- Nenhum seed obrigatório.

