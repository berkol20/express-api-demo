const express = require("express");
const userRoutes = require("./routes/users");

const app = express();
const PORT = 3000;

// JSON middleware
app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Server
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
