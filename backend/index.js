const express = require('express');
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const DataBase = require("./config/Database");

require("./middleware/passport-jwt");

const UserRoutes = require("./routes/UserRoutes");


app.use(express.json());

app.use("/user", UserRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});