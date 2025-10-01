
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
const port = 5000;



const usersRoutes = require("./routes/users");
const productsRoutes = require("./routes/products");

app.use(express.json());


// app.use("/tarefas", tarefasRoutes);
app.use("/users", usersRoutes);
app.use("/products", productsRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando!");
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
