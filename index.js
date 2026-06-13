import express from "express";

import libraryroutes from "./routes/libraryRoutes.js";
import adminroutes from "./routes/adminRoutes.js";
import booksroutes from "./routes/booksRoutes.js";
import usersroutes from "./routes/userRoutes.js";

import sequelize from "./utils/dbConnection.js";
import modelrelations from "./utils/allRelations.js";
const app = express();
app.use(express.json());

modelrelations();
// Test DB connection
sequelize
  .authenticate()
  .then(() => console.log(" DB Connected"))
  .catch(() => console.log(" DB Connection Failed"));
sequelize.sync();

// Routes
app.use("/library", libraryroutes);
app.use("/books", booksroutes);
app.use("/users", usersroutes);
app.use("/admin", adminroutes);

app.listen(1000, () => {
  console.log(" Server running on port 1000");
});
