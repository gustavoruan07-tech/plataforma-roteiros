require("dotenv").config();

const express = require("express");
const methodOverride = require("method-override");

const conectarBanco = require("./config/db");

const homeRoutes = require("./routes/homeRoutes");
const roteiroRoutes = require("./routes/roteiroRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();

// =========================
// CONEXÃO COM O BANCO
// =========================

conectarBanco();

// =========================
// CONFIGURAÇÕES
// =========================

app.set("view engine", "ejs");

// =========================
// MIDDLEWARES
// =========================

// Permite ler dados de formulários
app.use(express.urlencoded({ extended: true }));

// Permite receber JSON
app.use(express.json());

// Permite usar arquivos estáticos
app.use(express.static("public"));

// Permite usar PUT e DELETE em formulários
app.use(methodOverride("_method"));

// =========================
// ROTAS
// =========================

app.use("/", homeRoutes);

app.use("/roteiros", roteiroRoutes);

app.use("/api", apiRoutes);

// =========================
// SERVIDOR
// =========================

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
