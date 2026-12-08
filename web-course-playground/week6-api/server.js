const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// 1. Tüm etkinlikleri getir (GET all)
app.get("/api/events", async (req, res) => {
  const events = await prisma.event.findMany({
    orderBy: { date: "asc" }
  });
  res.json(events);
});

// 2. Tek bir etkinliği getir (GET one)
app.get("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }
  res.json(event);
});

// 3. Yeni etkinlik oluştur (POST)
app.post("/api/events", async (req, res) => {
  const { title, date } = req.body;
  if (!title || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }
  const event = await prisma.event.create({
    data: { title, date: new Date(date) }
  });
  res.status(201).json(event);
});

// 4. Etkinlik güncelle (PUT)
app.put("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const found = await prisma.event.findUnique({ where: { id } });
  if (!found) {
    return res.status(404).json({ error: "Event not found" });
  }
  const data = {};
  if (req.body.title) data.title = req.body.title;
  if (req.body.date) data.date = new Date(req.body.date);

  const event = await prisma.event.update({ where: { id }, data });
  res.json(event);
});

// 5. Etkinlik sil (DELETE)
app.delete("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const found = await prisma.event.findUnique({ where: { id } });
  if (!found) {
    return res.status(404).json({ error: "Event not found" });
  }
  await prisma.event.delete({ where: { id } });
  res.status(204).end();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});