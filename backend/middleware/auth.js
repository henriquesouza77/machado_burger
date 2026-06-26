const crypto = require("crypto");

function parseCookies(req) {
  const header = req.headers.cookie;
  if (!header) return {};
  return header.split("; ").reduce((acc, part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return acc;
    const key = decodeURIComponent(part.slice(0, idx).trim());
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    acc[key] = val;
    return acc;
  }, {});
}

// Sessão simples via cookie (sem Redis): assinatura HMAC.
// IMPORTANTE: use apenas em projeto simples.
function requireAdminAuth(db) {
  const secret = process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";

  return async function (req, res, next) {
    try {
      const cookies = parseCookies(req);
      const token = cookies["admin_session"];
      if (!token) return res.status(401).json({ error: "Não autenticado." });

      // formato: <adminId>.<timestamp>.<sig>
      const parts = String(token).split(".");
      if (parts.length !== 3) return res.status(401).json({ error: "Sessão inválida." });
      const [adminId, tsStr, sig] = parts;

      const ts = Number(tsStr);
      if (!adminId || !Number.isFinite(ts)) return res.status(401).json({ error: "Sessão inválida." });

      const payload = `${adminId}.${ts}`;
      const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
      if (expected !== sig) return res.status(401).json({ error: "Sessão inválida." });

      // expira em 24h
      if (Date.now() - ts > 24 * 60 * 60 * 1000) {
        return res.status(401).json({ error: "Sessão expirada." });
      }

      // valida que admin existe
      const { rows } = await db.query("SELECT id FROM admins WHERE id = $1", [adminId]);
      if (!rows.length) return res.status(401).json({ error: "Sessão inválida." });

      req.admin = { id: rows[0].id };
      next();
    } catch (err) {
      return res.status(401).json({ error: "Erro na autenticação." });
    }
  };
}

module.exports = { requireAdminAuth };

