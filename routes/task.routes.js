const express = require("express");
const {
  addTodo,
  getDatatask,
  searchName,
  updateTask,
  deleteData,
} = require("../controllers/task.controller");

const router = express.Router();

router.post("/datapost", addTodo);
router.get("/data", getDatatask);
router.get("/data/search", searchName);
router.put("/data/:id", updateTask);
router.delete("/data/:id", deleteData);

module.exports = router;
