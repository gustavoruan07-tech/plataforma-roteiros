const express = require("express");
const router = express.Router();

const axios = require("axios");

const Roteiro = require("../models/Roteiro");

const apiKey = require("../middleware/apiKey");

// ========================
// API DE ROTEIROS
// ========================

router.get("/roteiros", apiKey, async (req, res) => {
  try {
    const roteiros = await Roteiro.find();

    res.json(roteiros);
  } catch (erro) {
    res.status(500).json({
      erro: "Erro ao buscar roteiros",
    });
  }
});

// ========================
// API DE CLIMA
// ========================

router.get("/clima", async (req, res) => {
  try {
    const resposta = await axios.get(
      "https://api.open-meteo.com/v1/forecast?latitude=-3.7319&longitude=-38.5267&current=temperature_2m"
    );

    res.json(resposta.data);
  } catch (erro) {
    res.status(500).json({
      erro: "Erro ao consultar clima",
    });
  }
});

module.exports = router;
