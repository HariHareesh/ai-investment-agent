const express = require("express");
const cors = require("cors");
const researchRoutes = require("./routes/research.routes");
const { port } = require("./config/env");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "AI Investment Research Agent backend is running",
  });
});

app.use("/api/research", researchRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});