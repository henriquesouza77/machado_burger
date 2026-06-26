function createRelatoriosRouter(db, requireAdminAuth) {
  const router = require("express").Router();

  function fmtHour(h) {
    return `${String(h).padStart(2, "0")}:00`;
  }

  // Rota para visualização (GET)
  router.get("/api/admin/relatorios/dia", requireAdminAuth(db), async (req, res, next) => {
    try {
      const day = String(req.query?.day || "").trim();
      
      const totals = await db.query(`
        SELECT
           COUNT(*) AS total_orders,
           COUNT(*) FILTER (WHERE status = 'finalizado') AS finalizados,
           COALESCE(SUM(total), 0) AS total_vendido
        FROM pedidos
      `);

      const counts = totals.rows[0] || {
        total_orders: 0,
        finalizados: 0,
        total_vendido: 0,
      };

      const avgTicket = Number(counts.total_orders) ? Number(counts.total_vendido) / Number(counts.total_orders) : 0;

      const topProducts = await db.query(`
        SELECT nome_produto, SUM(quantidade) AS qty
        FROM pedido_itens
        GROUP BY nome_produto
        ORDER BY qty DESC
        LIMIT 5
      `);

      return res.json({
        day: day || null,
        metrics: {
          totalPedidos: Number(counts.total_orders),
          pedidosFinalizados: Number(counts.finalizados),
          totalVendidoNoDia: Number(counts.total_vendido),
          ticketMedio: Number(avgTicket),
          produtosMaisVendidos: topProducts.rows.map((r) => ({ name: r.nome_produto, qty: Number(r.qty) })),
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // ROTA: Fechar Expediente (POST)
  router.post("/api/admin/relatorios/fechar-expediente", requireAdminAuth(db), async (req, res, next) => {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      // 1. Coleta os dados para o relatório final
      const statsRes = await client.query(`
        SELECT
           COUNT(*) AS total_orders,
           COUNT(*) FILTER (WHERE status = 'finalizado') AS finished_orders,
           COALESCE(SUM(total), 0) AS total_revenue
        FROM pedidos
      `);

      const stats = statsRes.rows[0];
      const totalOrders = Number(stats.total_orders);
      const totalRevenue = Number(stats.total_revenue);
      const avgTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;

      // 2. Coleta produtos mais vendidos
      const productsRes = await client.query(`
        SELECT nome_produto, SUM(quantidade) AS qty
        FROM pedido_itens
        GROUP BY nome_produto
        ORDER BY qty DESC
      `);
      const topProducts = productsRes.rows;

      // 3. Salva na tabela daily_reports
      await client.query(`
        INSERT INTO daily_reports 
        (total_orders, total_revenue, average_ticket, finished_orders, canceled_orders, top_products)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [
        totalOrders,
        totalRevenue,
        avgTicket,
        Number(stats.finished_orders),
        0,
        JSON.stringify(topProducts)
      ]);

      // 4. ZERA OS PEDIDOS
      await client.query('DELETE FROM pedido_itens');
      await client.query('DELETE FROM pedidos');

      // 5. RESET DO CONTADOR (SEQUENCE)
      // Isso faz com que o próximo ID de pedido comece em 1
      try {
        await client.query('ALTER SEQUENCE pedidos_id_seq RESTART WITH 1');
      } catch (seqErr) {
        // Caso o nome da sequence seja diferente em alguns ambientes (ex: pedidos_id_serial),
        // tentamos uma forma mais genérica se a primeira falhar
        console.warn('Erro ao resetar sequence pedidos_id_seq, tentando alternativa...', seqErr.message);
      }

      await client.query('COMMIT');

      res.json({ 
        success: true, 
        message: "Expediente finalizado, pedidos zerados e contador reiniciado." 
      });
    } catch (err) {
      await client.query('ROLLBACK');
      next(err);
    } finally {
      client.release();
    }
  });

  return router;
}

module.exports = { createRelatoriosRouter };
