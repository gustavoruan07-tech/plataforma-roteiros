const express = require("express");
const router = express.Router();

const axios = require("axios");

const Roteiro = require("../models/Roteiro");

// ======================
// LISTAR TODOS
// ======================

router.get("/", async (req, res) => {
  try {
    const roteiros = await Roteiro.find();

    res.render("roteiros", { roteiros });
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao carregar roteiros");
  }
});

// ======================
// FORMULÁRIO NOVO
// ======================

router.get("/novo", (req, res) => {
  res.render("criar");
});

// ======================
// CRIAR
// ======================

router.post("/", async (req, res) => {
  try {
    const novoRoteiro = new Roteiro({
      titulo: req.body.titulo,
      descricao: req.body.descricao,
      cidade: req.body.cidade,
      categoria: req.body.categoria,
      duracao: req.body.duracao,
      precoEstimado: req.body.precoEstimado,
    });

    await novoRoteiro.save();

    res.redirect("/roteiros");
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao criar roteiro");
  }
});

// ======================
// FORMULÁRIO EDITAR
// ======================

router.get("/editar/:id", async (req, res) => {
  try {
    const roteiro = await Roteiro.findById(req.params.id);

    res.render("editar", { roteiro });
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao carregar edição");
  }
});

// ======================
// ATUALIZAR
// ======================

router.put("/:id", async (req, res) => {
  try {
    await Roteiro.findByIdAndUpdate(req.params.id, req.body);

    res.redirect("/roteiros");
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao atualizar roteiro");
  }
});

// ======================
// EXCLUIR
// ======================

router.delete("/:id", async (req, res) => {
  try {
    await Roteiro.findByIdAndDelete(req.params.id);

    res.redirect("/roteiros");
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao excluir roteiro");
  }
});

// ======================
// DETALHES + CLIMA
// ======================

router.get("/:id", async (req, res) => {
  try {
    const roteiro = await Roteiro.findById(req.params.id);

    const respostaClima = await axios.get(
      "https://api.open-meteo.com/v1/forecast?latitude=-3.7319&longitude=-38.5267&current=temperature_2m"
    );

    const temperatura = respostaClima.data.current.temperature_2m;

    res.render("detalhes", {
      roteiro,
      temperatura,
    });
  } catch (erro) {
    console.log(erro);

    res.send("Erro ao carregar detalhes");
  }
});

module.exports = router;
