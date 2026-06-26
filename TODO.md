# TODO - Machado Burger (PostgreSQL + novo fluxo de pedidos)

- [ ] (Fase A) Modelar schema PostgreSQL para pedidos/status e histórico
- [ ] (Fase A) Atualizar `backend/database/schema.sql` e `seed.sql` se necessário
- [ ] (Fase A) Implementar endpoints no backend (ou integrar no `server.js`):

  - [ ] `POST /api/orders/whatsapp-init`
  - [ ] `POST /api/orders/whatsapp-confirm`
  - [ ] Rotas para admin: listar pedidos, atualizar status
  - [ ] Endpoint de relatório do dia (fechamento de expediente)
- [ ] (Fase A) Garantir integração com autenticação admin (usar o que já existe)
- [ ] (Fase B) Criar/ajustar front-end do checkout em etapas (ETAPA 1-4)
- [ ] (Fase B) Validar campos obrigatórios e persistir draft/intent do WhatsApp
- [ ] (Fase B) Abrir WhatsApp contendo `whatsapp_code`
- [ ] (Fase C) Atualizar painel admin (`backend/admin/pedidos.html`/`admin.js`) para:
  - [ ] lista de pedidos com status
  - [ ] botões de status e botão “Finalizar Pedido”
- [ ] (Fase D) Implementar “Finalizar Expediente” com modal e métricas via SQL
- [ ] (Fase D) Melhorar acesso admin sem botão óbvio (login protegido)
- [ ] Testar fluxo completo: criar pedido → WhatsApp → confirmar no admin → pedido aparece

