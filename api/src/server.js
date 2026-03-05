require("dotenv").config();

const express = require("express");
const cors = require("cors");
const PORT  = process.env.PORT
const ticketRoutes = require("./routes/ticket.routes");

const authRoutes = require("./routes/auth.routes");
const invoiceRoutes = require("./routes/invoice.routes");
const adminRoute = require("./routes/admin")

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tickets", ticketRoutes);
app.use("/auth", authRoutes);
app.use("/invoices", invoiceRoutes);
app.use("/admin",adminRoute)

app.listen(PORT, () => {
  console.log("🚀 Servidor rodando na porta" , PORT);
});