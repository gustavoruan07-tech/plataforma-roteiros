const mongoose = require("mongoose");

async function conectarBanco() {
  try {
    console.log("Tentando conectar...");
    console.log(process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado!");
  } catch (erro) {
    console.log("Erro ao conectar ao MongoDB");
    console.log(erro);
  }
}

module.exports = conectarBanco;
