require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require("./config/database");
const { sequelize } = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const aiRoutes = require("./routes/aiRoutes");
const adminRoutes = require("./routes/adminRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");
const requestLogger = require("./middlewares/requestLogger");

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/admin", adminRoutes);
app.use(errorMiddleware);

app.get("/health", (req, res) => {
    res.json({ status: "ok", message: "Server is running" });
});

const port = process.env.PORT || 5000;
connectDB();
sequelize.sync();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});