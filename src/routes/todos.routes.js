import express from "express";
import fs from "fs";

const router = express.Router();
const dbPath = "./src/db.json";

const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

/* CREATE TODO */
router.post("/add", (req, res) => {
  const db = readDB();
  const newTodo = {
    id: Date.now(),
    ...req.body
  };

  db.todos.push(newTodo);
  writeDB(db);

  res.status(201).json(newTodo);
});

/* GET ALL TODOS */
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.todos);
});

/* GET SINGLE TODO */
router.get("/:todoId", (req, res) => {
  const db = readDB();
  const todo = db.todos.find(
    t => t.id === Number(req.params.todoId)
  );

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(200).json(todo);
});

/* UPDATE TODO */
router.put("/update/:todoId", (req, res) => {
  const db = readDB();
  const index = db.todos.findIndex(
    t => t.id === Number(req.params.todoId)
  );

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.todos[index] = { ...db.todos[index], ...req.body };
  writeDB(db);

  res.status(200).json(db.todos[index]);
});

/* DELETE TODO */
router.delete("/delete/:todoId", (req, res) => {
  const db = readDB();
  const todos = db.todos.filter(
    t => t.id !== Number(req.params.todoId)
  );

  if (todos.length === db.todos.length) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.todos = todos;
  writeDB(db);

  res.status(200).json({ message: "Todo deleted" });
});

export default router;
