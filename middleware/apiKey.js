module.exports = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return res.status(401).json({
      erro: "API Key não informada",
    });
  }

  if (apiKey !== "PW1-2026") {
    return res.status(403).json({
      erro: "API Key inválida",
    });
  }

  next();
};
