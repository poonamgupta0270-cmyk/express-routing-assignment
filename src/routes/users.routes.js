import express from "express";
import fs from "fs";

const router = express.Router();
const dbPath = "./src/db.json";

// Helper functions
const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

/* CREATE USER */
router.post("/add", (req, res) => {
  const db = readDB();
  const newUser = {
    id: Date.now(),
    ...req.body
  };

  db.users.push(newUser);
  writeDB(db);

  res.status(201).json(newUser);
});

/* GET ALL USERS */
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.users);
});

/* GET SINGLE USER */
router.get("/:userId", (req, res) => {
  const db = readDB();
  const user = db.users.find(
    u => u.id === Number(req.params.userId)
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

/* UPDATE USER */
router.put("/update/:userId", (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(
    u => u.id === Number(req.params.userId)
  );

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users[index] = { ...db.users[index], ...req.body };
  writeDB(db);

  res.status(200).json(db.users[index]);
});

/* DELETE USER */
router.delete("/delete/:userId", (req, res) => {
  const db = readDB();
  const users = db.users.filter(
    u => u.id !== Number(req.params.userId)
  );

  if (users.length === db.users.length) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users = users;
  writeDB(db);

  res.status(200).json({ message: "User deleted" });
});

export default router;
