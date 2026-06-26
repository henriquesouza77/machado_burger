const bcrypt = require("bcryptjs");
const crypto = require("crypto");

function toNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeItems(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((it) => ({
      name: String(it.name || "").trim(),
      unit_price: toNumber(it.price, 0),
      qty: Math.max(1, parseInt(it.qty || 1, 10) || 1),
    }))
    .filter((it) => it.name && it.unit_price >= 0);
}

function genWhatsappCode() {
  // código curto pra equipe digitar; suficiente para projeto simples
  return crypto.randomBytes(4).toString("hex").toUpperCase();
}

function createPedidosRouter(db, requireAdminAuth) {
  const router = require("express").Router();

  // ======= Cliente (site) =======
  // ETAPA 4: gera whatsapp_code e cria pedido em PENDENTE (não aparece no painel)
  router.post("/api/orders/whatsapp-init", async (req, res, next) => {
    try {
      const {
        customerName,
        customerPhone,
        customerEmail,
        addressStreet,
        addressNumber,
        addressNeighborhood,
        addressComplement,
        addressCity,
        paymentMethod,
        changeAmount,
        items,
        itemsSubtotal,
      } = req.body || {};

      if (!customerName || !customerPhone || !customerEmail) {
        return res.status(400).json({ error: "Preencha nome, telefone e e-mail." });
      }
      if (!addressStreet || !addressNumber || !addressNeighborhood || !addressCity) {
        return res.status(400).json({ error: "Preencha rua, número, bairro e cidade." });
      }
      const normalizedItems = normalizeItems(items);
      if (!normalizedItems.length) return res.status(400).json({ error: "Pedido sem itens." });

      const total = toNumber(itemsSubtotal, 0) || normalizedItems.reduce((sum, it) => sum + it.unit_price * it.qty, 0);

      const pm = String(paymentMethod || "").toUpperCase();
      const allowed = ["PIX", "DEBIT", "CREDIT", "CASH"];
      if (!allowed.includes(pm)) {
        return res.status(400).json({ error: "Forma de pagamento inválida." });
      }

      const whatsappCode = genWhatsappCode();

      // Implementação simples: status inicial RECEBIDO (exibe no painel) somente após confirm
      // então guardamos como status=RECEBIDO mas com whatsapp_status=PENDING e o painel filtra.
      const change = pm === "CASH" ? toNumber(changeAmount, 0) : null;

      const client = await db.connect();
      try {
        await client.query("BEGIN");

       
        const enderecoCompleto = [
  addressStreet,
  addressNumber,
  addressNeighborhood,
  addressComplement,
  addressCity
].filter(Boolean).join(", ");

const pedidoResult = await client.query(
  `INSERT INTO pedidos
   (
      cliente_nome,
      cliente_telefone,
      endereco,
      total,
      status
   )
   VALUES ($1,$2,$3,$4,$5)
   RETURNING id`,
  [
    customerName,
    customerPhone,
    enderecoCompleto,
    total,
    "recebido"
  ]
);

const pedidoId = pedidoResult.rows[0].id;
        for (const it of normalizedItems) {
  await client.query(
    `INSERT INTO pedido_itens
      (
        pedido_id,
        nome_produto,
        preco,
        quantidade
      )
      VALUES ($1,$2,$3,$4)`,
    [
      pedidoId,
      it.name,
      it.unit_price,
      it.qty
    ]
  );
}

        await client.query("COMMIT");
        return res.json({ ok: true,
           pedidoId
        });
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }
    } catch (err) {
      next(err);
    }
  });

  // ETAPA 4 (admin confirma manualmente): troca whatsapp_status e habilita exibição no painel
  router.post("/api/orders/whatsapp-confirm", requireAdminAuth(db), async (req, res, next) => {
    try {
      const code = String(req.body?.whatsappCode || "").trim().toUpperCase();
      if (!code) return res.status(400).json({ error: "whatsappCode é obrigatório." });

      const { rows } = await db.query(
        `SELECT id, status, whatsapp_status
         FROM orders
         WHERE whatsapp_code = $1
         FOR UPDATE`,
        [code]
      );

      if (!rows.length) return res.status(404).json({ error: "Pedido não encontrado para este código." });

      const order = rows[0];
      if (order.whatsapp_status === "CONFIRMED") {
        return res.json({ ok: true, message: "Pedido já confirmado." });
      }

      await db.query(
        `UPDATE orders
         SET whatsapp_status = 'CONFIRMED',
             status = COALESCE(status,'RECEBIDO')
         WHERE id = $1`,
        [order.id]
      );

      await db.query(
        `INSERT INTO order_status_history (order_id, status, changed_by)
         VALUES ($1,$2,'admin')`,
        [order.id, order.status]
      );

      return res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  // ======= Admin =======
  router.get("/api/admin/orders", requireAdminAuth(db), async (req, res, next) => {
  try {
    const pedidos = await db.query(`
      SELECT
        id,
        cliente_nome,
        cliente_telefone,
        endereco,
        total,
        status,
        criado_em
      FROM pedidos
      ORDER BY criado_em DESC
    `);

    const itens = await db.query(`
      SELECT
        pedido_id,
        nome_produto,
        preco,
        quantidade
      FROM pedido_itens
    `);

    const itensPorPedido = {};

    for (const item of itens.rows) {
      if (!itensPorPedido[item.pedido_id]) {
        itensPorPedido[item.pedido_id] = [];
      }

      itensPorPedido[item.pedido_id].push({
        product_name: item.nome_produto,
        qty: item.quantidade,
        unit_price: Number(item.preco)
      });
    }

    const resultado = pedidos.rows.map((pedido) => ({
      id: pedido.id,
      orderNumber: pedido.id,
      customerName: pedido.cliente_nome,
      customerPhone: pedido.cliente_telefone || "",
      address: {
        street: pedido.endereco || "",
        number: "",
        neighborhood: "",
        complement: "",
        city: ""
      },
      paymentMethod: "-",
      items: itensPorPedido[pedido.id] || [],
      totalAmount: Number(pedido.total),
      status: String(pedido.status || "").toUpperCase(),
      createdAt: pedido.criado_em
    }));

    res.json(resultado);

  } catch (err) {
    next(err);
  }
});

  router.patch("/api/admin/orders/:id/status", requireAdminAuth(db), async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    const status = String(req.body?.status || "").toLowerCase();

    const allowed = [
      "recebido",
      "em_preparo",
      "na_rota",
      "finalizado"
    ];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        error: "Status inválido."
      });
    }

    const { rows } = await db.query(
      `SELECT id, status
       FROM pedidos
       WHERE id = $1`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({
        error: "Pedido não encontrado."
      });
    }

    await db.query(
      `UPDATE pedidos
       SET status = $1
       WHERE id = $2`,
      [status, id]
    );

    return res.json({
      ok: true
    });

  } catch (err) {
    next(err);
  }
});

  return router;
}

module.exports = { createPedidosRouter };

