const crypto = require("crypto");
const bcrypt = require("bcryptjs");

module.exports = function createAuthRouter(db, requireAdminAuth) {
  const router = require("express").Router();

  router.post("/api/admin/login", async (req, res, next) => {
    try {
      // 1. Mudamos de 'username' para 'email'
      const email = String(req.body?.email || "").trim();
      const password = String(req.body?.password || "");
      
      // Atualizamos a mensagem de erro
      if (!email || !password) {
        return res.status(400).json({ error: "E-mail e senha são obrigatórios." });
      }

      // 2. Mudamos a query do banco para buscar pelo 'email'
      const { rows } = await db.query(
        `SELECT id, email, password_hash
         FROM admins
         WHERE email = $1`,
        [email]
      );

      if (!rows.length) {
        return res.status(401).json({ error: "Credenciais inválidas." });
      }

      const admin = rows[0];

      // A verificação da senha com bcrypt continua igual (muito seguro!)
      const ok = await bcrypt.compare(password, admin.password_hash);

      if (!ok) {
        return res.status(401).json({ error: "Credenciais inválidas." });
      }

      const secret = process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";
      const ts = Date.now();
      const payload = `${admin.id}.${ts}`;
      const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
      const token = `${admin.id}.${ts}.${sig}`;

      res.cookie("admin_session", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000
      });

      return res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  router.post("/api/admin/logout", (req, res) => {
    res.clearCookie("admin_session");
    res.json({ ok: true });
  });

  router.get("/api/admin/me", requireAdminAuth(db), async (req, res) => {
    res.json({ ok: true, adminId: req.admin.id });
  });

  return router;
};