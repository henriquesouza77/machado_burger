require("dotenv").config();

const express = require("express");
const compression = require("compression");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

let sharp = null;
try {
    sharp = require("sharp");
} catch (error) {
    sharp = null;
}

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const CARDAPIO_DIR = path.join(ROOT, "assets", "img", "cardapio");
const DATA_DIR = path.join(ROOT, "data");
const FALLBACK_IMAGE = "imagem-indisponivel.jpg";

const PRODUCTS = [
    { slug: "machado-burger", name: "Machado Burger", file: "machado-burger.jpg", price: 20.00, ingredients: "Blend bovino, queijo, alface, tomate, cebola e molho Machado." },
    { slug: "machado-salada", name: "Machado Salada", file: "machado-salada.jpg", price: 26.00, ingredients: "Blend bovino, queijo, alface, tomate, cebola roxa e maionese da casa." },
    { slug: "machado-egg", name: "Machado Egg", file: "machado-egg.jpg", price: 28.00, ingredients: "Blend bovino, queijo, ovo, salada e molho especial." },
    { slug: "machado-chicken", name: "Machado Chicken", file: "machado-chicken.jpg", price: 26.00, ingredients: "Frango empanado, queijo, alface, tomate e maionese artesanal." },
    { slug: "machado-cheddar", name: "Machado Cheddar", file: "machado-cheddar.jpg", price: 25.00, ingredients: "Blend bovino, cheddar cremoso, cebola caramelizada e pão selado." },
    { slug: "machado-monstro", name: "Machado Monstro", file: "machado-monstro.jpg", price: 36.00, ingredients: "Dois blends bovinos, queijo, bacon, salada, molho especial e pão brioche." }
];

fs.mkdirSync(CARDAPIO_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

function readJsonStore(name, fallback = []) {
    const filePath = path.join(DATA_DIR, `${name}.json`);
    if (!fs.existsSync(filePath)) return fallback;
    try {
        return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch (error) {
        return fallback;
    }
}

function writeJsonStore(name, value) {
    fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(value, null, 2));
}

function addJsonItem(name, payload) {
    const items = readJsonStore(name, []);
    const item = { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString(), ...payload };
    items.unshift(item);
    writeJsonStore(name, items.slice(0, 500));
    return item;
}

function getImageUrl(file) {
    const imagePath = path.join(CARDAPIO_DIR, file);
    if (!fs.existsSync(imagePath)) return `/assets/img/cardapio/${FALLBACK_IMAGE}`;
    const version = Math.round(fs.statSync(imagePath).mtimeMs);
    return `/assets/img/cardapio/${file}?v=${version}`;
}

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true);
        else cb(new Error("Arquivo inválido. Envie JPG, PNG ou WEBP."));
    }
});

app.use(compression());
app.use(express.json());

app.use((req, res, next) => {
    if (req.path.startsWith("/assets/img/cardapio/")) {
        res.setHeader("Cache-Control", "public, max-age=604800, immutable");
    }
    next();
});

app.use(express.static(ROOT, {
    etag: true,
    lastModified: true,
    maxAge: "1h"
}));

app.get("/cardapio", (req, res) => {
    res.sendFile(path.join(ROOT, "cardapio.html"));
});

app.get("/qr-code", (req, res) => {
    res.redirect("/#digital-menu");
});

app.get("/api/cardapio/images", (req, res) => {
    res.json(PRODUCTS.map(product => ({
        ...product,
        image: getImageUrl(product.file)
    })));
});

app.get("/api/admin/photos", (req, res) => {
    res.json(PRODUCTS.map(product => {
        const imagePath = path.join(CARDAPIO_DIR, product.file);
        return {
            ...product,
            exists: fs.existsSync(imagePath),
            image: getImageUrl(product.file)
        };
    }));
});

app.post("/api/admin/photos/:slug", upload.single("image"), async (req, res, next) => {
    try {
        const product = PRODUCTS.find(item => item.slug === req.params.slug);
        if (!product) return res.status(404).json({ error: "Lanche não encontrado." });
        if (!req.file) return res.status(400).json({ error: "Nenhuma imagem enviada." });

        const outputPath = path.join(CARDAPIO_DIR, product.file);
        if (sharp) {
            await sharp(req.file.buffer)
                .resize({ width: 1200, withoutEnlargement: true })
                .jpeg({ quality: 82, progressive: true })
                .toFile(outputPath);
        } else {
            fs.writeFileSync(outputPath, req.file.buffer);
        }

        res.json({ ok: true, image: `/assets/img/cardapio/${product.file}?v=${Date.now()}` });
    } catch (error) {
        next(error);
    }
});

app.delete("/api/admin/photos/:slug", (req, res) => {
    const product = PRODUCTS.find(item => item.slug === req.params.slug);
    if (!product) return res.status(404).json({ error: "Lanche não encontrado." });

    const imagePath = path.join(CARDAPIO_DIR, product.file);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    res.json({ ok: true, image: `/assets/img/cardapio/${FALLBACK_IMAGE}` });
});

app.get("/api/reviews", (req, res) => {
    const reviews = readJsonStore("reviews", []);
    res.json(reviews
        .filter(review => (review.status || "approved") === "approved")
        .sort((a, b) => Number(b.featured) - Number(a.featured) || new Date(b.createdAt) - new Date(a.createdAt))
        .map(review => ({
            id: review.id,
            name: review.name,
            email: review.email || "",
            phone: review.phone || "",
            score: review.score,
            comment: review.comment,
            img: review.img || "",
            createdAt: review.createdAt,
            status: review.status || "approved",
            featured: Boolean(review.featured)
        })));
});

app.post("/api/leads", (req, res) => {
    const lead = {
        name: String(req.body.name || "").trim(),
        email: String(req.body.email || "").trim(),
        phone: String(req.body.phone || "").trim(),
        source: String(req.body.source || "site").trim()
    };
    if (!lead.name || !lead.email || !lead.phone) return res.status(400).json({ error: "Dados de lead incompletos." });
    res.json(addJsonItem("leads", lead));
});

app.post("/api/reviews", (req, res) => {
    const review = {
        name: String(req.body.name || "Cliente Machado").trim(),
        email: String(req.body.email || "").trim(),
        phone: String(req.body.phone || "").trim(),
        score: Math.max(1, Math.min(5, Number(req.body.score) || 5)),
        comment: String(req.body.comment || "").trim(),
        img: String(req.body.img || "").trim(),
        ownerId: String(req.body.ownerId || "").trim(),
        status: "pending",
        featured: false
    };
    if (!review.comment) return res.status(400).json({ error: "Avaliação vazia." });
    if (review.email || review.phone) addJsonItem("leads", { name: review.name, email: review.email, phone: review.phone, source: "review" });
    res.json(addJsonItem("reviews", review));
});

app.get("/api/admin/reviews", (req, res) => {
    res.json(readJsonStore("reviews", []));
});

app.put("/api/admin/reviews/:id", (req, res) => {
    const reviews = readJsonStore("reviews", []);
    const index = reviews.findIndex(review => review.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Avaliação não encontrada." });
    reviews[index] = {
        ...reviews[index],
        name: String(req.body.name ?? reviews[index].name).trim(),
        score: Math.max(1, Math.min(5, Number(req.body.score ?? reviews[index].score) || 5)),
        comment: String(req.body.comment ?? reviews[index].comment).trim(),
        status: String((req.body.status ?? reviews[index].status) || "approved"),
        featured: Boolean(req.body.featured)
    };
    writeJsonStore("reviews", reviews);
    res.json(reviews[index]);
});

app.delete("/api/admin/reviews/:id", (req, res) => {
    const reviews = readJsonStore("reviews", []);
    const next = reviews.filter(review => review.id !== req.params.id);
    if (next.length === reviews.length) return res.status(404).json({ error: "Avaliação não encontrada." });
    writeJsonStore("reviews", next);
    res.json({ ok: true });
});

// ===============================
// PostgreSQL (orders/status)
// ===============================
const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.PGHOST || "localhost",
    port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
    database: process.env.PGDATABASE || "hamburgueria_db",
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD,
    ssl: process.env.PGSSLMODE ? { rejectUnauthorized: false } : undefined,
});

// As rotas/páginas admin são sempre registradas: se o Postgres não estiver configurado
// corretamente, as chamadas de API retornam um erro claro (ex: "connect ECONNREFUSED"),
// em vez de a própria página de login/dashboard sumir (o que parecia "painel não existe").
{
    const { requireAdminAuth } = require("./backend/middleware/auth");
    const createAuthRouter = require("./backend/routes/auth");
    const { createPedidosRouter } = require("./backend/routes/pedidos");
    const { createRelatoriosRouter } = require("./backend/routes/relatorios");

    app.use(createAuthRouter(pool, requireAdminAuth));
    app.use(createPedidosRouter(pool, requireAdminAuth));
    app.use(createRelatoriosRouter(pool, requireAdminAuth));

    // Serve admin pages
    app.get("/backend/admin/login.html", (req, res) => {
        res.sendFile(path.join(ROOT, "backend", "admin", "login.html"));
    });
    app.get("/backend/admin/pedidos.html", (req, res) => {
        res.sendFile(path.join(ROOT, "backend", "admin", "pedidos.html"));
    });
    app.get("/backend/admin/relatorios.html", (req, res) => {
        res.sendFile(path.join(ROOT, "backend", "admin", "relatorios.html"));
    });
    app.get("/backend/admin/dashboard.html", (req, res) => {
        res.sendFile(path.join(ROOT, "backend", "admin", "dashboard.html"));
    });
}

// Mantém compatibilidade com o antigo endpoint de orders (JSON) para não quebrar o site,
// mas o novo painel usa PostgreSQL.
app.post("/api/orders", (req, res) => {
    const items = Array.isArray(req.body.items) ? req.body.items : [];
    const total = Number(req.body.total) || items.reduce((sum, item) => sum + (Number(item.price) * (item.qty || 1)), 0);
    const order = addJsonItem("orders", {
        items: items.map(item => ({
            name: String(item.name || ""),
            price: Number(item.price) || 0,
            qty: Number(item.qty) || 1
        })),
        total,
        channel: String(req.body.channel || "site")
    });
    res.json(order);
});

// Mantém antigo dashboard (JSON). O painel de pedidos novo é separado em /backend/admin/pedidos.html.
app.get("/api/admin/dashboard", (req, res) => {
    const orders = readJsonStore("orders", []);
    const leads = readJsonStore("leads", []);
    const reviews = readJsonStore("reviews", []);
    const revenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
    const soldByProduct = PRODUCTS.map(product => {
        const sold = orders.reduce((sum, order) => {
            return sum + (order.items || []).reduce((itemSum, item) => itemSum + (item.name === product.name ? Number(item.qty) || 1 : 0), 0);
        }, 0);
        return { name: product.name, sold, revenue: sold * product.price };
    });
    const topProduct = soldByProduct.slice().sort((a, b) => b.sold - a.sold)[0] || soldByProduct[0];

    res.json({
        summary: {
            revenue,
            orders: orders.length,
            averageTicket: orders.length ? revenue / orders.length : 0,
            leads: leads.length,
            reviews: reviews.length,
            topProduct: topProduct ? topProduct.name : "-"
        },
        soldByProduct,
        recentOrders: orders.slice(0, 8),
        recentLeads: leads.slice(0, 8),
        recentReviews: reviews.slice(0, 8)
    });
});


app.use((error, req, res, next) => {
    res.status(400).json({ error: error.message || "Erro ao processar solicitação." });
});

app.listen(PORT, () => {
    console.log(`Machado Burger rodando em http://localhost:${PORT}`);
});
