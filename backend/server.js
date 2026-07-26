const express = require("express");
const cors = require("cors");
const app = express();
const bmiRoutes = require("./routes/bmi");
const dietRoutes = require("./routes/diet");
const authRoutes = require("./routes/auth");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/bmi", bmiRoutes);
app.use("/api/diet", dietRoutes);

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});