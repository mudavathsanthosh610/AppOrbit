// server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const modules = [
  { id: 1, name: "Messaging", short: "Chat, voice, media", original_size: 55 * 1024 * 1024, module_size: 7 * 1024 * 1024 },
  { id: 2, name: "Social Feed", short: "Posts & media", original_size: 120 * 1024 * 1024, module_size: 18 * 1024 * 1024 },
  { id: 3, name: "Payments", short: "UPI & transfers", original_size: 30 * 1024 * 1024, module_size: 4 * 1024 * 1024 },
  { id: 4, name: "Photos", short: "Optimized gallery", original_size: 220 * 1024 * 1024, module_size: 45 * 1024 * 1024 }
];

app.get("/modules", (req, res) => res.json(modules));

app.post("/optimize", (req, res) => {
  const optimized = modules.map(m => ({
    id: m.id,
    name: m.name,
    original_size: m.module_size,
    optimized_size: Math.round(m.module_size * 0.5)
  }));
  const total_original = optimized.reduce((a,b)=>a+b.original_size,0);
  const total_optimized = optimized.reduce((a,b)=>a+b.optimized_size,0);
  const savings_percent = Math.round((1-total_optimized/total_original)*100);
  res.json({ total_original, total_optimized, savings_percent, modules: optimized });
});

app.listen(4000, ()=>console.log("Backend running on http://localhost:4000"));
