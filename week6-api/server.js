const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
}

app.get("/api/events", async (req, res) => {
  const events = await prisma.event.findMany({
    orderBy: { date: "asc" }
  });
  res.json(events);
});

app.get("/api/events/:id", async (req, res) => {
  const id = Number(req.params.id);
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }
  res.json(event);
});

app.post("/api/events", requireAuth, async (req, res) => {
  const { title, date } = req.body;
  if (!title || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }
  const event = await prisma.event.create({
    data: {
      title,
      date: new Date(date),
      organizerId: req.user.userId
    }
  });
  res.status(201).json(event);
});

app.put("/api/events/:id", requireAuth, async (req, res) => {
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

app.delete("/api/events/:id", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const found = await prisma.event.findUnique({ where: { id } });
  if (!found) {
    return res.status(404).json({ error: "Event not found" });
  }
  await prisma.event.delete({ where: { id } });
  res.status(204).end();
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ error: "Name, email, password (8+)" });
  }

  const used = await prisma.user.findUnique({ where: { email } });
  if (used) {
    return res.status(400).json({ error: "Email already used" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash }
  });

  res.status(201).json({ id: user.id, name: user.name });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Missing data" });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    return res.status(401).json({ error: "Wrong email or password" });
  }

  const token = jwt.sign(
    { userId: user.id, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.json({ token, name: user.name });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
