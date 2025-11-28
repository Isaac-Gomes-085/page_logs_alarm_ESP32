const express = require("express");
const path = require("path");

const app = express();
const PORT = 8100;

app.use(express.json());

// pasta onde ficará a página web
app.use(express.static(path.join(__dirname, "public")));

// "banco" na memória (por enquanto)
let movements = [];

// rota para RECEBER dados do ESP32
app.post("/api/movements", (req, res) => {
  const { source } = req.body;

  const movement = {
    id: movements.length + 1,
    timestamp: new Date().toISOString(),
    source: source || "Sensor"
  };

  movements.push(movement);
  console.log("Novo movimento:", movement);

  res.status(201).json(movement);
});

// rota para a página PEGAR os dados
app.get("/api/movements", (req, res) => {
  const ordered = movements.slice().reverse();
  res.json(ordered);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
